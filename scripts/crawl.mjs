// Step 1 of migration: breadth-first crawl of every internal page of louisvillenorthcampground.com (seeded from the
// Rank Math sitemap and the WP REST page list), saving rendered HTML, then download every media file: everything
// referenced by the pages (img src/srcset, inline-style and CSS url(), video/poster, og:image, Elementor
// data-settings, Lottie JSON) plus every original in the WordPress media library (wp/v2/media), into
// _migration/originals/<wp-content path>.
// Usage: node scripts/crawl.mjs
import fs from 'node:fs/promises';
import { existsSync, createWriteStream } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const ROOT = 'https://louisvillenorthcampground.com';
const RAW = path.resolve('_migration/raw');
const ORIG = path.resolve('_migration/originals');
const UA = { 'User-Agent': 'Mozilla/5.0 (site-migration)' };
await fs.mkdir(RAW, { recursive: true });
await fs.mkdir(ORIG, { recursive: true });

async function get(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(90000) });
      return { status: r.status, ok: r.ok, url: r.url, text: await r.text(), type: r.headers.get('content-type') || '' };
    } catch (e) {
      if (i >= tries) return { status: 0, ok: false, url, text: '', type: '', err: e.message };
    }
  }
}
const norm = (u) => { const x = new URL(u, ROOT); x.hash = ''; x.search = ''; let p = x.pathname; if (!/\.[a-z0-9]+$/i.test(p) && !p.endsWith('/')) p += '/'; return x.origin + p; };
const slugOf = (u) => new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'home';
const MEDIA_EXT = /\.(jpe?g|png|gif|webp|avif|svg|mp4|webm|mov|mp3|pdf|ico|json)$/i;
const isUpload = (p) => /\/wp-content\/uploads\//.test(p);

const pages = new Map();
const media = new Set();
const external = new Set();
const seen = new Set();
const queue = [];
const enqueue = (u) => { const n = norm(u); if (!seen.has(n)) { seen.add(n); queue.push(n); } };
enqueue(`${ROOT}/`);
const sm = await get(`${ROOT}/page-sitemap.xml`);
for (const m of sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)) if (!MEDIA_EXT.test(m[1])) enqueue(m[1]); else media.add(m[1]);
const api = await get(`${ROOT}/wp-json/wp/v2/pages?per_page=100&_fields=link`);
if (api.ok) for (const p of JSON.parse(api.text)) enqueue(p.link);

function harvest(html, base) {
  const links = [];
  const h = html.replace(/\\\//g, '/'); // JSON-escaped URLs inside Elementor data-settings
  for (const m of h.matchAll(/\b(?:href|src|poster|data-src|data-bg|data-thumbnail|data-lazy-src)=["']([^"']+)["']/gi)) links.push(m[1]);
  for (const m of h.matchAll(/property="og:image" content="([^"]+)"/g)) links.push(m[1]);
  for (const m of h.matchAll(/https?:\/\/louisvillenorthcampground\.com\/wp-content\/uploads\/[^"'\s)&<>]+?\.(?:jpe?g|png|gif|webp|avif|svg|mp4|webm|mov|mp3|pdf|json)/gi)) links.push(m[0]);
  for (const m of h.matchAll(/\b(?:srcset|imagesrcset|data-srcset)=["']([^"']+)["']/gi)) for (const part of m[1].split(',')) links.push(part.trim().split(/\s+/)[0]);
  for (const m of h.matchAll(/url\(\s*(?:&quot;|["'])?([^"')&]+)(?:&quot;|["'])?\s*\)/gi)) links.push(m[1]);
  for (const raw of links) {
    if (!raw || raw.startsWith('data:') || raw.startsWith('#') || /^(mailto|tel|javascript|sms):/i.test(raw)) continue;
    let u;
    try { u = new URL(raw.replace(/&amp;/g, '&'), base); } catch { continue; }
    const clean = u.origin + u.pathname;
    if (u.origin === ROOT && isUpload(u.pathname) && MEDIA_EXT.test(u.pathname)) { media.add(clean); continue; }
    if (u.origin === ROOT) {
      if (/\/wp-(content|includes|json|admin)\//.test(u.pathname) || /\.(css|js|json|xml|txt|php)$/i.test(u.pathname) || /\/(feed|comments|xmlrpc)/.test(u.pathname)) continue;
      enqueue(u.href);
    } else if (/^https?:$/.test(u.protocol) && !/fonts\.(googleapis|gstatic)|gmpg\.org|w\.org|schema\.org/.test(u.host)) external.add(u.href);
  }
}

while (queue.length) {
  const url = queue.shift();
  const r = await get(url);
  const slug = slugOf(url);
  pages.set(url, { url, slug, status: r.status, final: r.url, type: r.type });
  console.log(r.status, url);
  if (!r.ok || !/html/.test(r.type)) continue;
  await fs.writeFile(path.join(RAW, `${slug}.html`), r.text);
  harvest(r.text, url);
}

// Elementor per-page CSS (uploads/elementor/css/post-*.css) carries background images.
for (const f of await fs.readdir(RAW)) {
  if (!f.endsWith('.html')) continue;
  const html = await fs.readFile(path.join(RAW, f), 'utf8');
  for (const m of html.matchAll(/href=['"]([^'"]+\/wp-content\/(?:uploads\/elementor\/css|themes\/[^'"]+)\/[^'"]+\.css)[^'"]*['"]/g)) {
    const css = await get(m[1]);
    if (css.ok) harvest(css.text, m[1]);
  }
}

// Every original in the WordPress media library, even ones no page uses.
const lib = JSON.parse(await fs.readFile('_migration/media-library.json', 'utf8'));
for (const m of lib) media.add(m.source_url);

const failed = [];
const list = [...media].sort();
await Promise.all(Array.from({ length: 6 }, async () => {
  while (list.length) {
    const url = list.shift();
    const u = new URL(url);
    const rel = u.origin === ROOT ? u.pathname.replace(/^\/wp-content\//, '') : `external/${u.host}${u.pathname}`;
    const dest = path.join(ORIG, decodeURIComponent(rel));
    if (existsSync(dest)) continue;
    await fs.mkdir(path.dirname(dest), { recursive: true });
    try {
      const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(180000) });
      if (!res.ok) { failed.push(`${res.status} ${url}`); continue; }
      await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    } catch (e) { failed.push(`ERR ${url} ${e.message}`); }
  }
}));

await fs.writeFile(path.join(RAW, '_urls.json'), JSON.stringify([...pages.values()].sort((a, b) => a.url.localeCompare(b.url)), null, 2));
await fs.writeFile('_migration/media-manifest.json', JSON.stringify({ media: [...media].sort(), failed }, null, 2));
await fs.writeFile('_migration/external-links.json', JSON.stringify([...external].sort(), null, 2));
console.log(`pages ${pages.size}, media ${media.size}, failed ${failed.length}, external ${external.size}`);
if (failed.length) console.log(failed.join('\n'));
