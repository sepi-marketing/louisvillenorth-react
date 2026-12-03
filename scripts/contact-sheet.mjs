// Dev helper: render a labelled contact sheet of every migrated image to the given output path.
// Usage: node scripts/contact-sheet.mjs <out.jpg>
import sharp from 'sharp';
import fs from 'node:fs';

const media = JSON.parse(fs.readFileSync('src/data/media.json', 'utf8'));
const keys = Object.keys(media).filter((k) => media[k].sm && /\.(jpe?g|png|webp)$/i.test(k));
const W = 220, H = 170, COLS = 8;
const rows = Math.ceil(keys.length / COLS);
const tiles = await Promise.all(keys.map(async (k, i) => {
  const img = await sharp(`public${media[k].sm}`).resize(W, H - 20, { fit: 'contain', background: '#ccc' }).toBuffer();
  const label = Buffer.from(`<svg width="${W}" height="20"><rect width="100%" height="100%" fill="#000"/><text x="3" y="14" font-size="11" fill="#fff" font-family="Arial">${k.slice(0, 30).replace(/&/g, '&amp;')}</text></svg>`);
  return [{ input: img, left: (i % COLS) * W, top: Math.floor(i / COLS) * H }, { input: label, left: (i % COLS) * W, top: Math.floor(i / COLS) * H + H - 20 }];
}));
await sharp({ create: { width: COLS * W, height: rows * H, channels: 3, background: '#fff' } }).composite(tiles.flat()).jpeg({ quality: 70 }).toFile(process.argv[2]);
console.log(keys.length, 'images');
