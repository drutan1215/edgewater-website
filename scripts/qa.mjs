/**
 * Visual / layout QA. Usage:
 *   npm run build && npm run preview   (in another terminal)
 *   node scripts/qa.mjs [baseUrl] [outDir] [paths...]
 * Checks every page for horizontal overflow, broken images and console errors,
 * and saves screenshots at phone / tablet / desktop widths.
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const [base = 'http://localhost:4321/edgewater-website', out = 'qa-shots', ...paths] = process.argv.slice(2);
const widths = [{ n: 'phone', w: 390, h: 844 }, { n: 'tablet', w: 820, h: 1180 }, { n: 'desktop', w: 1440, h: 900 }];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let problems = 0;
for (const p of paths.length ? paths : ['/']) {
  for (const v of widths) {
    const page = await browser.newPage({ viewport: { width: v.w, height: v.h } });
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(base + p, { waitUntil: 'networkidle' });
    // trigger lazy images + reveal
    await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 600) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise(r => setTimeout(r, 40)); } window.scrollTo({ top: 0, behavior: "instant" }); document.querySelectorAll("[data-reveal]").forEach(e => e.classList.add("is-in")); });
    await page.waitForTimeout(900);
    const r = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      wide: [...document.querySelectorAll('body *')].filter(el => { const b = el.getBoundingClientRect(); return b.right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed'; }).slice(0, 5).map(el => el.tagName + '.' + el.className),
      broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src),
    }));
    const issues = [];
    if (res && res.status() >= 400) issues.push(`HTTP ${res.status()}`);
    if (r.overflow > 0) issues.push(`overflow ${r.overflow}px ${r.wide.join(', ')}`);
    if (r.broken.length) issues.push(`broken images: ${r.broken.join(', ')}`);
    if (errors.length) issues.push(`console: ${errors.join(' | ')}`);
    if (issues.length) { problems++; console.log(`✗ ${p} [${v.n}] ${issues.join(' ; ')}`); }
    const file = path.join(out, `${(p.replace(/\//g, '_') || '_home').replace(/^_$/, '_home')}-${v.n}.png`);
    await page.screenshot({ path: file, fullPage: true });
    await page.close();
  }
}
await browser.close();
console.log(problems ? `${problems} problem(s)` : 'All checks passed');
process.exitCode = problems ? 1 : 0;
