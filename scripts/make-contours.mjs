// Generates src/assets/textures/contours.svg — a subtle topographic texture.
import fs from 'node:fs';
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const W = 1600, H = 1000;
const centers = [
  { x: 260, y: 220, rings: 14, step: 34 },
  { x: 1180, y: 640, rings: 18, step: 30 },
  { x: 1450, y: 90, rings: 9, step: 38 },
  { x: 520, y: 980, rings: 11, step: 36 },
];
let paths = '';
for (const c of centers) {
  const harm = Array.from({ length: 5 }, (_, k) => ({ a: (rnd() * 0.18) / (k + 1), p: rnd() * Math.PI * 2, k: k + 2 }));
  const sx = 1 + rnd() * 0.6, sy = 0.7 + rnd() * 0.4;
  for (let r = 1; r <= c.rings; r++) {
    const R = r * c.step;
    let d = '';
    const N = 72;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * Math.PI * 2;
      let m = 1;
      for (const h of harm) m += h.a * Math.sin(h.k * t + h.p + r * 0.07);
      const x = c.x + Math.cos(t) * R * m * sx;
      const y = c.y + Math.sin(t) * R * m * sy;
      d += (i ? 'L' : 'M') + x.toFixed(0) + " " + y.toFixed(0);
    }
    const sw = r % 5 === 0 ? 1.6 : 0.8;
    paths += `<path d="${d}Z" stroke-width="${sw}"/>`;
  }
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#c6cedb">${paths}</g></svg>`;
fs.mkdirSync('src/assets/textures', { recursive: true });
fs.writeFileSync('src/assets/textures/contours.svg', svg);
console.log('contours.svg', (svg.length / 1024).toFixed(1) + ' KB');
