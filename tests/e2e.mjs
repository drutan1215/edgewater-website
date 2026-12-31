/**
 * End-to-end checks against a running preview server.
 *   npm run build && npm run preview   (separate terminal)
 *   node tests/e2e.mjs [baseUrl]
 */
import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://localhost:4321/edgewater-website';
const browser = await chromium.launch();
const results = [];
async function step(name, fn) {
  try { await fn(); results.push(['✓', name]); } catch (e) { results.push(['✗', name, e.message.split('\n')[0]]); }
}
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await step('patio designer: full configuration prices correctly', async () => {
  await page.goto(`${base}/estimators/patio-designer`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.check('input[name=sizeId][value="15x20"]');
  await page.check('input[name=finish][value=stamped]');
  await page.check('input[name=patternId][value=wood-plank]');
  await page.check('input[name=colorId][value=premium-custom]');
  await page.fill('#cnote', 'warm gray');
  await page.check('input[name=border]');
  await page.check('input[name=removal]');
  await page.check('input[name=firePit]');
  await page.check('input[name=steps][value="2"]');
  const total = await page.textContent('[data-total]');
  // 8750 + 2*300 + 800 + 70*20 + 300*6 + 2250 + 2*950
  assert.equal(total, '$17,500');
  const svgCount = await page.locator('[data-preview] svg').count();
  assert.equal(svgCount, 2);
});

await step('patio designer: selections persist across reload, reset clears', async () => {
  await page.reload();
  assert.equal(await page.textContent('[data-total]'), '$17,500');
  await page.click('[data-reset]');
  assert.equal(await page.textContent('[data-total]'), '$6,750');
});

await step('patio designer: custom size interpolates', async () => {
  await page.check('input[name=sizeId][value=custom]');
  await page.fill('#cw', '12');
  await page.fill('#cl', '20');
  assert.equal(await page.textContent('[data-total]'), '$5,750');
});

await step('estimate hands off to the quote form', async () => {
  await page.check('input[name=sizeId][value="20x20"]');
  await page.check('input[name=firePit]');
  await page.click('[data-quote]');
  await page.waitForURL(/\/contact\?/);
  assert.ok(await page.isChecked('input[name=service][value=patios]'));
  assert.ok(await page.isVisible('[data-attached]'));
  const text = await page.inputValue('[data-estimate-text]');
  assert.match(text, /Fire pit: Yes/);
  assert.match(text, /Starting at \$10,250/);
});

await step('quote form: validation blocks empty steps and focuses first error', async () => {
  await page.goto(`${base}/contact`);
  await page.click('[data-step="1"] [data-next]');
  assert.ok(await page.isVisible('[data-err-summary]'));
  await page.check('input[name=service][value=grading]');
  await page.click('[data-step="1"] [data-next]');
  await page.click('[data-step="2"] [data-next]');
  assert.equal(await page.getAttribute('#q-loc', 'aria-invalid'), 'true');
  const focused = await page.evaluate(() => document.activeElement?.id);
  assert.equal(focused, 'q-loc');
  await page.fill('#q-loc', '44333');
  await page.selectOption('#q-time', { index: 2 });
  await page.fill('#q-desc', 'Yard holds water by the back patio after every rain.');
  await page.click('[data-step="2"] [data-next]');
  await page.fill('#q-name', 'Test Person');
  await page.fill('#q-phone', '330555');
  await page.fill('#q-email', 'nope');
  await page.click('[data-submit]');
  assert.equal(await page.getAttribute('#q-phone', 'aria-invalid'), 'true');
  assert.equal(await page.getAttribute('#q-email', 'aria-invalid'), 'true');
});

await step('quote form: unconfigured endpoint never reports false success', async () => {
  const endpoint = await page.getAttribute('[data-quote-form]', 'data-endpoint');
  await page.fill('#q-phone', '330-555-0100');
  await page.fill('#q-email', 'test@example.com');
  await page.click('[data-submit]');
  if (!endpoint) {
    const msg = await page.textContent('[data-result]');
    assert.match(msg, /isn’t connected/);
    assert.ok(!page.url().includes('thanks'));
  } else {
    results.push(['…', 'endpoint configured — live submission not exercised by tests']);
  }
});


async function fillAll(p) {
  await p.check("input[name=service][value=patios]");
  await p.click("[data-step=\"1\"] [data-next]");
  await p.fill("#q-loc", "44333");
  await p.selectOption("#q-time", { index: 1 });
  await p.fill("#q-desc", "New 15x20 stamped patio behind the house.");
  await p.click("[data-step=\"2\"] [data-next]");
  await p.fill("#q-name", "Test Person");
  await p.fill("#q-phone", "330-555-0100");
  await p.fill("#q-email", "test@example.com");
}
for (const [label, status, expectThanks] of [["success redirects to confirmation", 200, true], ["server error shows message, no redirect", 500, false]]) {
  await step(`quote form (simulated endpoint): ${label}`, async () => {
    const p = await browser.newPage();
    // Pretend an endpoint is configured, before the form script initialises.
    await p.addInitScript(() => {
      new MutationObserver((_, obs) => { const f = document.querySelector("[data-quote-form]"); if (f) { f.setAttribute("data-endpoint", "https://forms.test/submit"); obs.disconnect(); } }).observe(document, { childList: true, subtree: true });
    });
    let posted = null;
    await p.route("https://forms.test/submit", async (route) => { posted = route.request().postData() || ""; await route.fulfill({ status, contentType: "application/json", body: JSON.stringify({ ok: status === 200 }) }); });
    await p.goto(`${base}/contact`);
    await fillAll(p);
    await p.click("[data-submit]");
    if (expectThanks) {
      await p.waitForURL(/contact\/thanks/);
      assert.match(await p.textContent("h1"), /Thanks, Test/);
      assert.ok(posted && posted.includes("test@example.com") && posted.includes("44333"));
    } else {
      await p.waitForSelector("[data-result]:not([hidden])");
      assert.match(await p.textContent("[data-result]"), /didn’t go through/);
      assert.ok(!p.url().includes("thanks"));
    }
    await p.close();
  });
}

await step('gallery filter shows only matching projects', async () => {
  await page.goto(`${base}/gallery`);
  const all = await page.locator('[data-grid] .pcard:visible').count();
  await page.click('[data-filter=drainage]');
  const vis = await page.locator('[data-grid] .pcard:visible').count();
  assert.ok(vis > 0 && vis < all, `${vis} of ${all}`);
  assert.match(page.url(), /filter=drainage/);
  await page.goto(`${base}/gallery?filter=patios`);
  assert.equal(await page.getAttribute('[data-filter=patios]', 'aria-pressed'), 'true');
});

await step('before/after slider responds to keyboard', async () => {
  await page.goto(`${base}/services/retaining-walls`);
  const range = page.locator('[data-ba] .range').first();
  await range.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  const pos = await page.locator('[data-ba] .frame').first().evaluate((el) => el.style.getPropertyValue('--pos'));
  assert.equal(pos, '52%');
});

const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await step('mobile: menu opens, closes with Escape; action bar visible', async () => {
  await phone.goto(`${base}/`);
  assert.ok(await phone.isVisible('.action-bar'));
  await phone.click('[data-menu-toggle]');
  assert.ok(await phone.isVisible('#mobile-menu'));
  await phone.keyboard.press('Escape');
  assert.ok(!(await phone.isVisible('#mobile-menu')));
});

await step('legacy blog URL redirects', async () => {
  await phone.goto(`${base}/blog/how-much-does-a-french-drain-cost-in-akron`);
  await phone.waitForURL(/how-to-fix-poor-yard-drainage/);
});

await step('no uncaught page errors', async () => assert.deepEqual(errors, []));

await browser.close();
for (const r of results) console.log(r.join('  '));
process.exitCode = results.some((r) => r[0] === '✗') ? 1 : 0;
