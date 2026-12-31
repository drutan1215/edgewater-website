// One-time helper: resize source photos into src/assets/photos as lean JPEGs.
// Usage: node scripts/import-photos.mjs <sourceDir> [file1 file2 ...]
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [src, ...only] = process.argv.slice(2);
const out = path.resolve('src/assets/photos');
fs.mkdirSync(out, { recursive: true });
const files = (only.length ? only : fs.readdirSync(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const name = f.replace(/\.(png|jpe?g|webp)$/i, '.jpg');
  await sharp(path.join(src, f))
    .rotate()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(out, name));
  console.log('✓', name);
}
