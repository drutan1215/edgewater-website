// Dev helper: slice a tall full-page screenshot into viewable JPEG chunks.
// Usage: node scripts/slice.mjs <dir> <file.png> [chunkHeight] [outWidth]
import sharp from 'sharp';
import path from 'node:path';
const [dir, file, ch = '2400', ow = '900'] = process.argv.slice(2);
const f = path.join(dir, file);
const m = await sharp(f).metadata();
const H = Number(ch), n = Math.ceil(m.height / H);
for (let i = 0; i < n; i++) {
  const h = Math.min(H, m.height - i * H);
  await sharp(f).extract({ left: 0, top: i * H, width: m.width, height: h }).resize(Number(ow)).jpeg({ quality: 70 }).toFile(path.join(dir, `${file.replace('.png', '')}-${i}.jpg`));
}
console.log(n, 'chunks');
