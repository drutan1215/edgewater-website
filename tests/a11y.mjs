/** Accessibility audit (axe-core, WCAG 2.1 AA) for every page in the sitemap. */
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:4321/edgewater-website';
const site = fs.readFileSync('dist/sitemap-0.xml', 'utf8');
const paths = [...site.matchAll(/<loc>[^<]*?\/edgewater-website([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
const browser = await chromium.launch();
const ctx = await browser.newContext({ reducedMotion: 'reduce' });
const tally = {};
for (const p of paths) {
  const page = await ctx.newPage();
  await page.goto(base + p, { waitUntil: 'networkidle' });
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of r.violations) {
    tally[v.id] ??= { impact: v.impact, help: v.help, pages: new Set(), sample: v.nodes[0]?.target.join(' ') + ' :: ' + (v.nodes[0]?.failureSummary || '').split('\n')[1] };
    tally[v.id].pages.add(p);
  }
  await page.close();
}
await browser.close();
const ids = Object.keys(tally);
for (const id of ids) console.log(`✗ ${id} [${tally[id].impact}] ${tally[id].help} — ${tally[id].pages.size} page(s), e.g. ${[...tally[id].pages][0]}\n    ${tally[id].sample}`);
console.log(ids.length ? `${ids.length} rule(s) violated across ${paths.length} pages` : `No WCAG A/AA violations across ${paths.length} pages`);
process.exitCode = ids.length ? 1 : 0;
