/**
 * ─────────────────────────────────────────────────────────────
 *  ESTIMATOR PRICING — edit numbers here, nowhere else
 * ─────────────────────────────────────────────────────────────
 * Every estimator reads from this file.
 *
 * `status`
 *   'published'   – prices Edgewater already publishes (current patio designer)
 *   'placeholder' – SAMPLE numbers only. The estimator shows a visible
 *                   "sample pricing" warning. Replace with approved numbers
 *                   and change status to 'approved'.
 *   'approved'    – owner-approved prices.
 *
 * `showPrices` — set false to hide dollar amounts and show only
 * quantities / a "request a quote" prompt for that estimator.
 */

export type PricingStatus = 'published' | 'approved' | 'placeholder';

export const disclaimer =
  'Estimates are preliminary and based on standard site conditions. Final pricing is confirmed after an on-site consultation, measurements, site accessibility and individual project requirements.';

/* ───────────── Concrete patio designer ───────────── */
export const patio = {
  status: 'published' as PricingStatus, // from the current edgewaterexcavating.com designer
  showPrices: true,
  /** Starting price by size, standard site conditions. */
  sizes: [
    { id: '10x10', width: 10, length: 10, broom: 3500, stamped: 4750 },
    { id: '10x15', width: 10, length: 15, broom: 4250, stamped: 5750 },
    { id: '10x20', width: 10, length: 20, broom: 5000, stamped: 6750 },
    { id: '12x20', width: 12, length: 20, broom: 5750, stamped: 7500 },
    { id: '15x20', width: 15, length: 20, broom: 6750, stamped: 8750 },
    { id: '20x20', width: 20, length: 20, broom: 8000, stamped: 10500 },
    { id: '20x25', width: 20, length: 25, broom: 9500, stamped: 12500 },
    { id: '20x30', width: 20, length: 30, broom: 10800, stamped: 14400 },
    { id: '30x30', width: 30, length: 30, broom: 15300, stamped: 19800 },
  ],
  /**
   * Custom sizes: 'interpolate' estimates between the published size prices
   * (and extends the 30×30 per-sq-ft rate above 900 sq ft).
   * TODO(confirm): Edgewater to approve — the current site gives no price
   * for custom sizes. Set to 'quote' to show "priced at consultation" instead.
   */
  customSizePricing: 'interpolate' as 'interpolate' | 'quote',
  customLimits: { minFeet: 4, maxFeet: 100 },
  finishes: {
    broom: {
      name: 'Standard Broom Finish',
      description: 'A clean, timeless finish with a lightly textured, slip-resistant surface.',
    },
    stamped: {
      name: 'Decorative Stamped Concrete',
      description: 'Replicates the look of natural stone, slate, brick or wood. Sealed after curing.',
    },
  },
  patterns: [
    { id: 'ashlar-slate', name: 'Ashlar Slate', surchargePerSqft: 0 },
    { id: 'seamless-slate', name: 'Seamless Slate', surchargePerSqft: 0 },
    { id: 'random-stone', name: 'Random Stone', surchargePerSqft: 0 },
    { id: 'wood-plank', name: 'Wood Plank', surchargePerSqft: 2 },
    { id: 'cobblestone', name: 'Cobblestone', surchargePerSqft: 0 },
    { id: 'large-stone', name: 'Large Stone', surchargePerSqft: 0 },
  ],
  colors: [
    { id: 'natural-gray', name: 'Natural Gray', hex: '#b4b2ad' },
    { id: 'charcoal-gray', name: 'Charcoal Gray', hex: '#6a6b70' },
    { id: 'light-gray', name: 'Light Gray', hex: '#d5d4cf' },
    { id: 'sandstone', name: 'Sandstone', hex: '#d8c19c' },
    { id: 'tan', name: 'Tan', hex: '#c4a276' },
    { id: 'brown', name: 'Brown', hex: '#8b6a50' },
  ],
  premiumCustomColor: 800,
  borderPerLinearFoot: 20,
  removalPerSqft: 6,
  firePit: 2250,
  perStep: 950,
  maxSteps: 5,
  included: [
    'Excavation and site preparation',
    'Compacted stone base',
    'Concrete forming',
    'Steel reinforcement',
    '4-inch, 4,500 PSI concrete',
    'Control joints',
    'Professional concrete finishing',
    'Sealing for stamped concrete',
    'Final jobsite cleanup',
  ],
};

/* ───────────── Concrete driveway ───────────── */
export const concreteDriveway = {
  status: 'placeholder' as PricingStatus, // TODO(pricing): replace sample numbers & set 'approved'
  showPrices: true,
  /** Installed price per sq ft by thickness — includes excavation, base, forms, reinforcement, broom finish. */
  perSqftByThickness: { 4: 9.5, 5: 10.75, 6: 12 } as Record<number, number>,
  thicknessNotes: {
    4: 'Typical for passenger cars',
    5: 'Better for pickups & frequent heavy use',
    6: 'RVs, trailers, equipment',
  } as Record<number, string>,
  finishes: [
    { id: 'broom', name: 'Broom finish', perSqft: 0 },
    { id: 'stamped-border', name: 'Broom with stamped border', perSqft: 0, borderPerLinearFoot: 20 },
    { id: 'stamped', name: 'Fully stamped', perSqft: 6.5 },
  ],
  removalPerSqft: 3.5, // tear-out & haul-away of existing concrete or asphalt
  walkwayPerSqft: 10,
  parkingPadPerSqft: 9.5,
  apronPerSqft: 0, // set if the city apron is priced differently
  minimum: 4500,
  /** Estimates are shown as a range: total × low … total × high */
  range: { low: 0.9, high: 1.15 },
};

/* ───────────── Gravel driveway ───────────── */
export const gravelDriveway = {
  status: 'placeholder' as PricingStatus, // TODO(pricing)
  showPrices: true,
  materials: [
    { id: '304', name: '#304 crushed limestone', note: 'Compacts hard — the most common Ohio driveway base', tonsPerCuYd: 1.5, perTon: 32 },
    { id: '411', name: '#411 limestone', note: 'Finer topping that binds into a smooth surface', tonsPerCuYd: 1.4, perTon: 34 },
    { id: '57', name: '#57 limestone', note: 'Clean ¾–1" stone, drains well, stays loose', tonsPerCuYd: 1.4, perTon: 36 },
    { id: 'recycled', name: 'Recycled crushed concrete', note: 'Economical, compacts well', tonsPerCuYd: 1.4, perTon: 24 },
  ],
  depths: [4, 6, 8, 10, 12], // inches
  defaultDepth: 6,
  installPerSqft: 1.25, // spreading, grading, compaction labor
  prep: {
    none: { name: 'Existing drive in good shape — top dress only', perSqft: 0 },
    light: { name: 'Light grading & reshaping', perSqft: 0.75 },
    excavate: { name: 'Excavate soft soil / new driveway path', perSqft: 2.5 },
  },
  fabricPerSqft: 0.45, // geotextile separation fabric
  culvert: 1500, // per driveway culvert, if needed
  deliveryFee: 175,
  minimum: 1500,
  range: { low: 0.85, high: 1.2 },
};

/* ───────────── Grading / excavation / site work questionnaire ───────────── */
export const siteWork = {
  status: 'placeholder' as PricingStatus, // TODO(pricing)
  showPrices: true,
  /** Base range (USD) for a "medium" project with open access and normal soil. */
  projectTypes: [
    { id: 'regrade', name: 'Yard regrading / water toward the house', low: 2500, high: 6000, service: 'grading' },
    { id: 'level', name: 'Yard leveling (after pool, deck, stump removal)', low: 1200, high: 3500, service: 'grading' },
    { id: 'drainage', name: 'Drainage fix / standing water / culvert', low: 2000, high: 7500, service: 'drainage' },
    { id: 'pad', name: 'Pad prep — garage, shed, pole barn, addition', low: 1800, high: 5500, service: 'site-preparation' },
    { id: 'foundation', name: 'Foundation / basement / addition excavation', low: 6000, high: 18000, service: 'excavation' },
    { id: 'trench', name: 'Utility trench (water, sewer, electric)', low: 1500, high: 6000, service: 'excavation' },
    { id: 'clearing', name: 'Land / lot clearing', low: 2500, high: 9000, service: 'land-clearing' },
    { id: 'wall', name: 'Retaining wall (boulder or block)', low: 4000, high: 15000, service: 'retaining-walls' },
  ],
  sizes: [
    { id: 'small', name: 'Small', hint: 'Under ~1,000 sq ft or one small area', factor: 0.6 },
    { id: 'medium', name: 'Medium', hint: '~1,000–5,000 sq ft, part of a yard', factor: 1 },
    { id: 'large', name: 'Large', hint: '~5,000 sq ft to ½ acre', factor: 1.9 },
    { id: 'xlarge', name: 'Very large', hint: '½ acre or more', factor: 3.2 },
  ],
  access: [
    { id: 'open', name: 'Open — trucks & equipment can drive right up', factor: 1 },
    { id: 'limited', name: 'Limited — gate, side yard or landscaping to protect', factor: 1.15 },
    { id: 'tight', name: 'Tight — narrow passage, fences, steep or hand-work areas', factor: 1.35 },
  ],
  soil: [
    { id: 'normal', name: 'Normal / firm', factor: 1 },
    { id: 'wet', name: 'Wet or soft areas', factor: 1.15 },
    { id: 'rock', name: 'Rock, roots or old debris expected', factor: 1.25 },
    { id: 'unknown', name: 'Not sure', factor: 1.1 },
  ],
  haul: [
    { id: 'none', name: 'Keep soil on site', add: 0 },
    { id: 'some', name: 'Some soil hauled away', add: 600 },
    { id: 'lots', name: 'Lots hauled away / fill brought in', add: 1800 },
  ],
  topsoilAdd: 650,
};
