/**
 * Pure estimator calculations. No DOM access — used by the estimator UIs and
 * by the unit tests in /tests. All prices come from src/config/pricing.ts.
 */
import { patio, concreteDriveway, gravelDriveway, siteWork } from '../config/pricing.ts';

export interface LineItem {
  label: string;
  detail?: string;
  amount: number | null; // null = priced at consultation
}

export interface Estimate {
  items: LineItem[];
  total: number;
  /** Optional range. When absent, `total` is a "starting at" price. */
  low?: number;
  high?: number;
  summary: Record<string, string>;
  notes: string[];
}

const round = (n: number, to = 1) => Math.round(n / to) * to;
export const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/* ───────────────────── Patio ───────────────────── */

export type Finish = 'broom' | 'stamped';

export interface PatioInput {
  sizeId: string | 'custom';
  width?: number;
  length?: number;
  finish: Finish;
  patternId?: string;
  colorId?: string; // id from patio.colors or 'premium-custom'
  customColorNote?: string;
  border: boolean;
  borderFeet?: number;
  removal: boolean;
  removalSqft?: number;
  firePit: boolean;
  steps: number | 'custom';
}

export function patioDimensions(input: Pick<PatioInput, 'sizeId' | 'width' | 'length'>) {
  if (input.sizeId !== 'custom') {
    const s = patio.sizes.find((x) => x.id === input.sizeId);
    if (!s) throw new Error(`Unknown patio size ${input.sizeId}`);
    return { width: s.width, length: s.length, sqft: s.width * s.length, custom: false };
  }
  const { minFeet, maxFeet } = patio.customLimits;
  const clamp = (n: number | undefined) => Math.min(maxFeet, Math.max(minFeet, Math.round(Number(n) || minFeet)));
  const width = clamp(input.width);
  const length = clamp(input.length);
  return { width, length, sqft: width * length, custom: true };
}

/** Base price for any area using the published size table. */
export function patioBasePrice(sqft: number, finish: Finish): number {
  const table = [...patio.sizes]
    .map((s) => ({ sqft: s.width * s.length, price: s[finish] }))
    .sort((a, b) => a.sqft - b.sqft);
  const exact = table.find((t) => t.sqft === sqft);
  if (exact) return exact.price;
  const first = table[0];
  const last = table[table.length - 1];
  if (sqft <= first.sqft) return first.price; // minimum job
  if (sqft >= last.sqft) return round((last.price / last.sqft) * sqft, 10);
  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (sqft > a.sqft && sqft < b.sqft) {
      const t = (sqft - a.sqft) / (b.sqft - a.sqft);
      return round(a.price + t * (b.price - a.price), 10);
    }
  }
  return last.price;
}

export function estimatePatio(input: PatioInput): Estimate {
  const dim = patioDimensions(input);
  const perimeter = 2 * (dim.width + dim.length);
  const finish = patio.finishes[input.finish];
  const items: LineItem[] = [];
  const notes: string[] = [];

  const quoteOnly = dim.custom && patio.customSizePricing === 'quote';
  const base = quoteOnly ? null : patioBasePrice(dim.sqft, input.finish);
  items.push({
    label: `${dim.width} × ${dim.length} ft ${input.finish === 'stamped' ? 'stamped' : 'broom-finish'} patio`,
    detail: `${dim.sqft.toLocaleString()} sq ft${dim.custom ? ' · custom size' : ''}`,
    amount: base,
  });
  if (dim.custom && !quoteOnly) notes.push('Custom-size pricing is estimated from our standard size rates.');

  let patternName: string | undefined;
  let colorName: string | undefined;
  if (input.finish === 'stamped') {
    const pattern = patio.patterns.find((p) => p.id === input.patternId) ?? patio.patterns[0];
    patternName = pattern.name;
    if (pattern.surchargePerSqft > 0) {
      items.push({
        label: `${pattern.name} pattern`,
        detail: `${dim.sqft} sq ft × ${money(pattern.surchargePerSqft)}`,
        amount: pattern.surchargePerSqft * dim.sqft,
      });
    }
    if (input.colorId === 'premium-custom') {
      colorName = `Premium custom color${input.customColorNote ? ` — ${input.customColorNote}` : ''}`;
      items.push({ label: 'Premium custom coloring', amount: patio.premiumCustomColor });
    } else {
      colorName = (patio.colors.find((c) => c.id === input.colorId) ?? patio.colors[0]).name;
    }
  }

  let borderFeet = 0;
  if (input.border) {
    borderFeet = Math.min(perimeter, Math.max(1, Math.round(input.borderFeet ?? perimeter)));
    items.push({
      label: 'Decorative stamped border',
      detail: `${borderFeet} linear ft × ${money(patio.borderPerLinearFoot)}`,
      amount: borderFeet * patio.borderPerLinearFoot,
    });
  }

  let removalSqft = 0;
  if (input.removal) {
    removalSqft = Math.min(20000, Math.max(1, Math.round(input.removalSqft ?? dim.sqft)));
    items.push({
      label: 'Existing concrete removal',
      detail: `${removalSqft.toLocaleString()} sq ft × ${money(patio.removalPerSqft)}`,
      amount: removalSqft * patio.removalPerSqft,
    });
  }

  if (input.firePit) items.push({ label: 'Built-in fire pit', amount: patio.firePit });

  if (input.steps === 'custom') {
    items.push({ label: 'Concrete steps', detail: 'Custom requirements', amount: null });
  } else if (input.steps > 0) {
    const n = Math.min(patio.maxSteps, Math.max(0, Math.round(input.steps)));
    items.push({
      label: `Concrete steps`,
      detail: `${n} ${n === 1 ? 'step' : 'steps'} × ${money(patio.perStep)}`,
      amount: n * patio.perStep,
    });
  }

  const total = items.reduce((sum, i) => sum + (i.amount ?? 0), 0);
  if (items.some((i) => i.amount === null)) notes.push('Some items are priced during your consultation.');

  return {
    items,
    total,
    summary: {
      Project: 'Concrete patio',
      Size: `${dim.width} × ${dim.length} ft (${dim.sqft} sq ft)${dim.custom ? ' — custom' : ''}`,
      Finish: finish.name,
      ...(patternName ? { Pattern: patternName } : {}),
      ...(colorName ? { Color: colorName } : {}),
      Border: input.border ? `Yes — ${borderFeet} linear ft` : 'No',
      'Concrete removal': input.removal ? `Yes — ${removalSqft} sq ft` : 'No',
      'Fire pit': input.firePit ? 'Yes' : 'No',
      Steps: input.steps === 'custom' ? 'Custom requirements' : input.steps ? String(input.steps) : 'None',
    },
    notes,
  };
}

/* ───────────────────── Concrete driveway ───────────────────── */

export interface ConcreteDrivewayInput {
  length: number;
  width: number;
  thickness: 4 | 5 | 6;
  finishId: string;
  removal: boolean;
  walkwaySqft: number;
  parkingPadSqft: number;
}

export function estimateConcreteDriveway(input: ConcreteDrivewayInput): Estimate {
  const c = concreteDriveway;
  const length = Math.max(1, Math.round(input.length || 0));
  const width = Math.max(1, Math.round(input.width || 0));
  const sqft = length * width;
  const rate = c.perSqftByThickness[input.thickness] ?? c.perSqftByThickness[4];
  const finish = c.finishes.find((f) => f.id === input.finishId) ?? c.finishes[0];
  const items: LineItem[] = [
    { label: `${input.thickness}" concrete driveway`, detail: `${sqft.toLocaleString()} sq ft × ${money(rate)}`, amount: sqft * rate },
  ];
  if (finish.perSqft > 0) items.push({ label: finish.name, detail: `${sqft.toLocaleString()} sq ft × ${money(finish.perSqft)}`, amount: sqft * finish.perSqft });
  if ('borderPerLinearFoot' in finish && finish.borderPerLinearFoot) {
    const lf = 2 * length;
    items.push({ label: 'Stamped border (both edges)', detail: `${lf} linear ft × ${money(finish.borderPerLinearFoot)}`, amount: lf * finish.borderPerLinearFoot });
  }
  if (input.removal) items.push({ label: 'Remove & haul existing driveway', detail: `${sqft.toLocaleString()} sq ft × ${money(c.removalPerSqft)}`, amount: sqft * c.removalPerSqft });
  const walk = Math.max(0, Math.round(input.walkwaySqft || 0));
  if (walk) items.push({ label: 'Walkway', detail: `${walk} sq ft × ${money(c.walkwayPerSqft)}`, amount: walk * c.walkwayPerSqft });
  const pad = Math.max(0, Math.round(input.parkingPadSqft || 0));
  if (pad) items.push({ label: 'Parking pad / extension', detail: `${pad} sq ft × ${money(c.parkingPadPerSqft)}`, amount: pad * c.parkingPadPerSqft });

  let total = items.reduce((s, i) => s + (i.amount ?? 0), 0);
  const notes: string[] = [];
  if (total < c.minimum) {
    notes.push(`Projects have a ${money(c.minimum)} minimum.`);
    total = c.minimum;
  }
  const cuYd = ((sqft + walk + pad) * (input.thickness / 12)) / 27;
  return {
    items,
    total,
    low: round(total * c.range.low, 50),
    high: round(total * c.range.high, 50),
    summary: {
      Project: 'Concrete driveway',
      Dimensions: `${length} × ${width} ft (${sqft} sq ft)`,
      Thickness: `${input.thickness} in`,
      Finish: finish.name,
      'Remove existing': input.removal ? 'Yes' : 'No',
      Walkway: walk ? `${walk} sq ft` : 'None',
      'Parking pad / extension': pad ? `${pad} sq ft` : 'None',
      'Approx. concrete': `${cuYd.toFixed(1)} cu yd`,
    },
    notes,
  };
}

/* ───────────────────── Gravel driveway ───────────────────── */

export interface GravelInput {
  length: number;
  width: number;
  depth: number; // inches
  materialId: string;
  prep: keyof typeof gravelDriveway.prep;
  fabric: boolean;
  culvert: boolean;
}

export function gravelQuantity(length: number, width: number, depthIn: number, tonsPerCuYd: number) {
  const sqft = Math.max(0, length) * Math.max(0, width);
  const cuYd = (sqft * (depthIn / 12)) / 27;
  return { sqft, cuYd, tons: cuYd * tonsPerCuYd };
}

export function estimateGravel(input: GravelInput): Estimate {
  const g = gravelDriveway;
  const length = Math.max(1, Math.round(input.length || 0));
  const width = Math.max(1, Math.round(input.width || 0));
  const material = g.materials.find((m) => m.id === input.materialId) ?? g.materials[0];
  const q = gravelQuantity(length, width, input.depth, material.tonsPerCuYd);
  const tons = Math.ceil(q.tons);
  const prep = g.prep[input.prep] ?? g.prep.none;
  const items: LineItem[] = [
    { label: material.name, detail: `≈ ${tons} tons (${q.cuYd.toFixed(1)} cu yd at ${input.depth}")`, amount: tons * material.perTon },
    { label: 'Delivery', amount: g.deliveryFee },
    { label: 'Spread, grade & compact', detail: `${q.sqft.toLocaleString()} sq ft × ${money(g.installPerSqft)}`, amount: q.sqft * g.installPerSqft },
  ];
  if (prep.perSqft > 0) items.push({ label: prep.name, detail: `${q.sqft.toLocaleString()} sq ft × ${money(prep.perSqft)}`, amount: q.sqft * prep.perSqft });
  if (input.fabric) items.push({ label: 'Geotextile fabric', detail: `${q.sqft.toLocaleString()} sq ft × ${money(g.fabricPerSqft)}`, amount: q.sqft * g.fabricPerSqft });
  if (input.culvert) items.push({ label: 'Driveway culvert', amount: g.culvert });
  let total = items.reduce((s, i) => s + (i.amount ?? 0), 0);
  const notes: string[] = [];
  if (total < g.minimum) {
    notes.push(`Projects have a ${money(g.minimum)} minimum.`);
    total = g.minimum;
  }
  return {
    items,
    total,
    low: round(total * g.range.low, 50),
    high: round(total * g.range.high, 50),
    summary: {
      Project: 'Gravel driveway',
      Dimensions: `${length} × ${width} ft (${q.sqft} sq ft)`,
      Depth: `${input.depth} in`,
      Material: material.name,
      'Approx. quantity': `${tons} tons / ${q.cuYd.toFixed(1)} cu yd`,
      'Site prep': prep.name,
      Fabric: input.fabric ? 'Yes' : 'No',
      Culvert: input.culvert ? 'Yes' : 'No',
    },
    notes,
  };
}

/* ───────────────────── Grading / excavation questionnaire ───────────────────── */

export interface SiteWorkInput {
  typeId: string;
  sizeId: string;
  accessId: string;
  soilId: string;
  haulId: string;
  topsoil: boolean;
}

export function estimateSiteWork(input: SiteWorkInput): Estimate {
  const s = siteWork;
  const type = s.projectTypes.find((t) => t.id === input.typeId) ?? s.projectTypes[0];
  const size = s.sizes.find((x) => x.id === input.sizeId) ?? s.sizes[1];
  const access = s.access.find((x) => x.id === input.accessId) ?? s.access[0];
  const soil = s.soil.find((x) => x.id === input.soilId) ?? s.soil[0];
  const haul = s.haul.find((x) => x.id === input.haulId) ?? s.haul[0];
  const factor = size.factor * access.factor * soil.factor;
  const add = haul.add + (input.topsoil ? s.topsoilAdd : 0);
  const low = round(type.low * factor + add, 100);
  const high = round(type.high * factor + add, 100);
  return {
    items: [
      { label: type.name, detail: `${size.name} project`, amount: null },
      ...(haul.add ? [{ label: haul.name, amount: haul.add }] : []),
      ...(input.topsoil ? [{ label: 'Topsoil for seed or sod', amount: s.topsoilAdd }] : []),
    ],
    total: round((low + high) / 2, 100),
    low,
    high,
    summary: {
      Project: type.name,
      Size: `${size.name} — ${size.hint}`,
      Access: access.name,
      'Soil / conditions': soil.name,
      'Soil hauling': haul.name,
      Topsoil: input.topsoil ? 'Yes' : 'No',
    },
    notes: ['Site work varies widely — this range is a planning guide, not a quote.'],
  };
}
