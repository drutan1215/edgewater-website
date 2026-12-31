// Verifies every internal link/asset in dist/ points to a file that exists.
// Usage: node scripts/check-links.mjs [basePath]
import fs from 'node:fs';
import path from 'node:path';
const base = (process.argv[2] ?? '/edgewater-website').replace(/\/$/, '');
const dist = path.resolve('dist');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);
const exists = (u) => {
  let p = decodeURIComponent(u.split(/[?#]/)[0]);
  if (base && p.startsWith(base)) p = p.slice(base.length);
  if (p === '' || p === '/') return fs.existsSync(path.join(dist, 'index.html'));
  const f = path.join(dist, p);
  return fs.existsSync(f) && fs.statSync(f).isFile() || fs.existsSync(f + '.html') || fs.existsSync(path.join(f, 'index.html'));
};
const bad = new Map(); let n = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"|srcset="([^"]+)"/g)) {
    const urls = m[1] ? [m[1]] : m[2].split(',').map((s) => s.trim().split(' ')[0]);
    for (const u of urls) {
      if (!u.startsWith('/') || u.startsWith('//')) continue;
      n++;
      if (!exists(u)) bad.set(u, path.relative(dist, f));
    }
  }
}
for (const [u, f] of bad) console.log(`✗ ${u}  (in ${f})`);
console.log(`${n} internal references checked across ${files.length} pages — ${bad.size ? bad.size + ' broken' : 'all resolve'}`);
process.exitCode = bad.size ? 1 : 0;
