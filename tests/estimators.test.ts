import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimatePatio, patioBasePrice, estimateConcreteDriveway, estimateGravel, gravelQuantity, estimateSiteWork } from '../src/lib/estimators.ts';
import { patio } from '../src/config/pricing.ts';

const basePatio = { sizeId: '10x10', finish: 'broom' as const, border: false, removal: false, firePit: false, steps: 0 };

test('published patio size prices are used exactly', () => {
  for (const s of patio.sizes) {
    assert.equal(estimatePatio({ ...basePatio, sizeId: s.id }).total, s.broom);
    assert.equal(estimatePatio({ ...basePatio, sizeId: s.id, finish: 'stamped', patternId: 'ashlar-slate', colorId: 'natural-gray' }).total, s.stamped);
  }
});

test('patio upgrades are itemized and summed', () => {
  // 15x20 stamped wood plank, premium color, full border, removal, fire pit, 2 steps
  const e = estimatePatio({ sizeId: '15x20', finish: 'stamped', patternId: 'wood-plank', colorId: 'premium-custom', border: true, removal: true, firePit: true, steps: 2 });
  const expected = 8750 + 2 * 300 + 800 + 70 * 20 + 300 * 6 + 2250 + 2 * 950;
  assert.equal(e.total, expected);
  assert.equal(e.items.length, 7);
  assert.equal(e.summary.Pattern, 'Wood Plank');
});

test('border length is capped at the perimeter', () => {
  const e = estimatePatio({ ...basePatio, border: true, borderFeet: 999 });
  assert.equal(e.total, 3500 + 40 * 20);
});

test('custom sizes interpolate between published sizes', () => {
  assert.equal(patioBasePrice(100, 'broom'), 3500);
  assert.equal(patioBasePrice(125, 'broom'), 3880); // halfway 3500→4250, rounded to $10
  assert.equal(patioBasePrice(50, 'broom'), 3500); // minimum
  assert.equal(patioBasePrice(1800, 'broom'), 30600); // 30x30 rate × 2
  const e = estimatePatio({ ...basePatio, sizeId: 'custom', width: 12, length: 20 });
  assert.equal(e.total, 5750);
});

test('custom dimensions are clamped to limits', () => {
  const e = estimatePatio({ ...basePatio, sizeId: 'custom', width: 1, length: 500 });
  assert.match(e.summary.Size, /^4 × 100 ft/);
});

test('custom steps are flagged for consultation', () => {
  const e = estimatePatio({ ...basePatio, steps: 'custom' });
  assert.equal(e.total, 3500);
  assert.ok(e.items.some((i) => i.amount === null));
});

test('concrete driveway math', () => {
  const e = estimateConcreteDriveway({ length: 50, width: 12, thickness: 4, finishId: 'broom', removal: true, walkwaySqft: 40, parkingPadSqft: 0 });
  const expected = 600 * 9.5 + 600 * 3.5 + 40 * 10;
  assert.equal(e.total, expected);
  assert.ok(e.low! < e.total && e.high! > e.total);
  assert.equal(e.summary['Approx. concrete'], ((640 * (4 / 12)) / 27).toFixed(1) + ' cu yd');
});

test('concrete driveway minimum applies', () => {
  const e = estimateConcreteDriveway({ length: 5, width: 5, thickness: 4, finishId: 'broom', removal: false, walkwaySqft: 0, parkingPadSqft: 0 });
  assert.equal(e.total, 4500);
});

test('gravel quantity: 100x10 ft at 6 in ≈ 18.5 cu yd', () => {
  const q = gravelQuantity(100, 10, 6, 1.5);
  assert.equal(q.cuYd.toFixed(2), '18.52');
  assert.equal(q.tons.toFixed(2), '27.78');
  const e = estimateGravel({ length: 100, width: 10, depth: 6, materialId: '304', prep: 'none', fabric: false, culvert: false });
  assert.equal(e.total, 28 * 32 + 175 + 1000 * 1.25);
});

test('site work range scales with factors', () => {
  const base = estimateSiteWork({ typeId: 'regrade', sizeId: 'medium', accessId: 'open', soilId: 'normal', haulId: 'none', topsoil: false });
  assert.equal(base.low, 2500);
  assert.equal(base.high, 6000);
  const tight = estimateSiteWork({ typeId: 'regrade', sizeId: 'medium', accessId: 'tight', soilId: 'normal', haulId: 'some', topsoil: true });
  assert.equal(tight.low, Math.round((2500 * 1.35 + 600 + 650) / 100) * 100);
});
