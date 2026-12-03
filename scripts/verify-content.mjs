// Checks that every heading (H1–H6, at its original level), paragraph, list item, text block, button label, form
// label and image of each original louisvillenorthcampground.com page — plus the site-wide header and footer — is
// present on the matching prerendered page in dist/. Run after `npm run build`.
// The originals are snapshotted from the crawl (_migration/raw, local only) into _migration/expected-content.json,
// which is committed so CI can run the same check. Exits 1 on any miss.
// `node scripts/verify-content.mjs --snapshot` only rewrites the snapshot and prints it.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const SNAP = '_migration/expected-content.json';
// Whitespace-insensitive (<br> vs space is presentational); zero-width spaces and nbsp ignored.
const norm = (s) => (s || '').replace(/[\s ​‌‍﻿]+/g, '').toLowerCase();
const key = (u) => (u || '').split('?')[0].replace(/^.*\/wp-content\//, '');
// Images that are broken (HTTP 404) on the live site: the new pages use campground photos instead. See AUDIT.md.
const BROKEN = new Set(['uploads/2024/02/camp-on-the-kentucky-amenities-pic.jpg', 'uploads/2024/02/camp-on-the-kentucky-pri.jpg', 'uploads/2024/02/camp-on-the-kentucky-location.jpg']);
// Elementor crops / WP size variants of a photo -> the original the new pages render responsively.
const SAME_IMAGE = {
  'uploads/elementor/thumbs/Louiseville-north-campground-shopping-qmxzuo65g4ozyf4cdandss6jhm8eanlripojd162rs.jpg': 'uploads/2024/04/Louiseville-north-campground-shopping.jpg',
  'uploads/elementor/thumbs/dining-qmxzuo65g4ozyf4cdandss6jhm8eanlripojd162rs.jpeg': 'uploads/2024/04/dining.jpeg',
};

// Owner-approved wording changes, 2026-12-03 (AUDIT.md §3 and §5): [original wording, new wording]. Applied to the
// original headings and text, so the new pages must show the corrected wording at the same heading level.
const APPROVED_EDITS = [
  ['Our Camp on the Kentucky!', 'Louisville North Campground!'],
  ['Welcome to Welcome to', 'Welcome to'],
  ['Dinning', 'Dining'],
  ['Sams, ', 'Sam’s Club, '],
  ['Krogers, Meijer’s', 'Kroger, Meijer'],
  ['for Sell on Site', 'for Sale on Site'],
  ['pass that light', 'past that light'],
  ['LOUSVILLE', 'LOUISVILLE'],
].map(([a, b]) => [norm(a), norm(b)]);
const approved = (t) => APPROVED_EDITS.reduce((s, [a, b]) => s.split(a).join(b), t);

function textSegments($, el) {
  const html = ($(el).html() || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h[1-6])>/gi, '\n');
  return cheerio.load(`<x>${html}</x>`)('x').text().split('\n').map((s) => s.trim()).filter((s) => s.length > 1);
}

function collect($, root, items) {
  root.find('h1,h2,h3,h4,h5,h6').each((_, h) => { const t = norm($(h).text()); if (t) items.push({ kind: 'heading', tag: h.tagName, t }); });
  root.find('[data-widget_type="text-editor.default"] .elementor-widget-container').each((_, el) => {
    for (const s of textSegments($, el)) items.push({ kind: 'text', t: norm(s) });
  });
  root.find('p, li, .elementor-icon-list-text, .elementor-button-text, label, button[type=submit]').each((_, el) => {
    if ($(el).find('p, li').length || $(el).closest('nav, .elementor-nav-menu--dropdown').length) return;
    const t = norm($(el).text()).replace(/\*$/, '');
    if (t.length > 1) items.push({ kind: 'text', t });
  });
  root.find('img').each((_, i) => {
    const src = key($(i).attr('data-lazy-src') || $(i).attr('src'));
    if (src && src.startsWith('uploads/') && !BROKEN.has(src)) items.push({ kind: 'image', key: SAME_IMAGE[src] || src });
  });
  root.find('a[href*="/wp-content/uploads/"]').each((_, a) => { const k = key($(a).attr('href')); if (/\.(jpe?g|png|webp)$/i.test(k)) items.push({ kind: 'image', key: k }); });
  // Section background photos (Elementor background / slideshow settings).
  root.find('[data-settings*="uploads"]').each((_, el) => {
    for (const m of ($(el).attr('data-settings') || '').replace(/\\\//g, '/').matchAll(/wp-content\/(uploads\/[^"]+?\.(?:jpe?g|png|webp))/gi)) items.push({ kind: 'image', key: m[1] });
  });
}

function snapshot() {
  const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8')).filter((u) => u.status === 200 && /html/.test(u.type));
  const out = {};
  for (const { url, slug } of urls) {
    const route = new URL(url).pathname;
    const $ = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
    $('[data-cfemail]').each((_, el) => { const hex = $(el).attr('data-cfemail'); const k = parseInt(hex.slice(0, 2), 16); let s = ''; for (let i = 2; i < hex.length; i += 2) s += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ k); $(el).replaceWith(s); });
    const items = [];
    collect($, $('[data-elementor-type="wp-post"], [data-elementor-type="wp-page"]').first(), items);
    if (route === '/') {
      // Site-wide header and footer are checked once, on the home page.
      collect($, $('[data-elementor-type="header"]').first(), items);
      collect($, $('[data-elementor-type="footer"]').first(), items);
    }
    const seen = new Set();
    out[route] = items.filter((it) => { const k = JSON.stringify(it); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  fs.writeFileSync(SNAP, JSON.stringify(out, null, 1));
  return out;
}

const expected = fs.existsSync('_migration/raw/_urls.json') ? snapshot() : JSON.parse(fs.readFileSync(SNAP, 'utf8'));
if (process.argv.includes('--snapshot')) {
  for (const [r, items] of Object.entries(expected)) console.log(`\n## ${r}\n` + items.map((i) => `${i.kind === 'heading' ? i.tag : i.kind}: ${i.t || i.key}`).join('\n'));
  process.exit(0);
}

const media = JSON.parse(fs.readFileSync('src/data/media.json', 'utf8'));
const localOf = (k) => { let m = media[k]; if (m?.sameAs) m = media[m.sameAs]; return m?.src?.split('/').pop()?.replace(/\.webp$/, ''); };
let misses = 0, checked = 0;

for (const [route, items] of Object.entries(expected)) {
  const newHtml = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const $n = cheerio.load(newHtml);
  const newText = norm($n('body').text());
  const newHeadings = $n('h1,h2,h3,h4,h5,h6').map((_, h) => `${h.tagName}:${norm($n(h).text())}`).get();
  const report = [];
  for (const it of items) {
    checked++;
    const want = it.t && approved(it.t);
    const note = want !== it.t ? ' (approved edit)' : '';
    if (it.kind === 'heading') {
      if (!newText.includes(want)) report.push(`MISSING ${it.tag}: ${want}${note}`);
      else if (!newHeadings.some((x) => x.startsWith(it.tag + ':') && x.includes(want))) report.push(`LEVEL   ${it.tag} not kept for: ${want}${note}`);
    } else if (it.kind === 'text') {
      if (!newText.includes(want)) report.push(`MISSING text: ${want.slice(0, 120)}${note}`);
    } else {
      const local = localOf(it.key);
      if (!local || !newHtml.includes(`/media/${local}`)) report.push(`MISSING image: ${it.key}`);
    }
  }
  misses += report.length;
  if (!items.length) report.push('NOTHING CHECKED — original content container not found');
  console.log(`${report.length ? '✗' : '✓'} ${route} (${items.length} items)${report.length ? '\n   ' + report.join('\n   ') : ''}`);
}
console.log(`\n${checked} original items checked, ${misses} problems`);
process.exit(misses ? 1 : 0);
