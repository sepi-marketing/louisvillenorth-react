// Step 3 of migration: build web-optimized copies of the archived originals (_migration/originals, mirrored from
// wp-content/) into public/media and write src/data/media.json (wp-content path -> local optimized files + size).
// WordPress size variants (name-1024x683.jpg) are skipped when the full-size original was downloaded too: the site
// renders responsive sizes from the original instead. Originals stay untouched in _migration/originals (committed).
// Usage: node scripts/optimize-media.mjs
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('_migration/originals');
const OUT = path.resolve('public/media');
const MAP = path.resolve('src/data/media.json');
await fs.mkdir(OUT, { recursive: true });

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = (await walk(SRC)).map((f) => path.relative(SRC, f).replace(/\\/g, '/'));
const all = new Set(files);
const map = {};
const used = new Set();
for (const rel of files.sort()) {
  const file = path.join(SRC, rel);
  const name = path.basename(rel);
  const ext = path.extname(name).toLowerCase();
  // name-1024x683.jpg / name-scaled.jpg next to its original -> same photo, skip.
  const variantOf = rel.replace(/-\d+x\d+(?=\.[a-z]+$)/i, '');
  const scaledOf = variantOf.replace(/(\.[a-z]+)$/i, '-scaled$1');
  if (variantOf !== rel && all.has(variantOf)) { map[rel] = { sameAs: variantOf }; continue; }
  if (variantOf !== rel && all.has(scaledOf)) { map[rel] = { sameAs: scaledOf }; continue; }
  // Elementor thumbs carry a random suffix: uploads/elementor/thumbs/dining-qmxz....jpeg -> dining
  let base = name.slice(0, -ext.length).replace(/-q[a-z0-9]{40,}$/, '').replace(/-scaled(-\d)?$/, '$1').toLowerCase();
  while (used.has(base)) base += '-b';
  used.add(base);
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
    const lg = path.join(OUT, `${base}.webp`);
    const sm = path.join(OUT, `${base}-sm.webp`);
    const src = () => sharp(file).rotate();
    if (!existsSync(lg)) await src().resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(lg);
    if (!existsSync(sm)) await src().resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(sm);
    const meta = await sharp(lg).metadata();
    map[rel] = { src: `/media/${base}.webp`, sm: `/media/${base}-sm.webp`, w: meta.width, h: meta.height };
    if (ext === '.png' && (await sharp(file).stats()).isOpaque === false) {
      await fs.copyFile(file, path.join(OUT, `${base}.png`));
      map[rel].png = `/media/${base}.png`;
    }
  } else {
    await fs.copyFile(file, path.join(OUT, `${base}${ext}`));
    map[rel] = { src: `/media/${base}${ext}` };
  }
}
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
await fs.writeFile(MAP, JSON.stringify(sorted, null, 1));
console.log('done', Object.keys(map).length, 'entries,', Object.values(map).filter((m) => m.src).length, 'web files');
