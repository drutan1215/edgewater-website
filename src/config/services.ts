import type { PhotoId } from './photos';

/**
 * SERVICES
 * Each entry generates /services/<slug>. Order here = order on the site.
 * `category` values are the portfolio filter tags (see projects.ts).
 *
 * Service list confirmed from the current website (service pages, gallery
 * links, area pages and the homepage tagline). Demolition, sewer/water line
 * and pond work appear only in old blog posts and are not listed until
 * Edgewater confirms them — see docs/LAUNCH-CHECKLIST.md.
 */

export type Category =
  | 'excavation'
  | 'concrete'
  | 'driveways'
  | 'patios'
  | 'grading'
  | 'drainage'
  | 'retaining-walls'
  | 'site-preparation';

export const categoryLabels: Record<Category, string> = {
  excavation: 'Excavation',
  concrete: 'Concrete',
  driveways: 'Driveways',
  patios: 'Patios',
  grading: 'Grading',
  drainage: 'Drainage',
  'retaining-walls': 'Retaining Walls',
  'site-preparation': 'Site Preparation',
};

export interface Service {
  slug: string;
  name: string;
  /** Short label for cards & menus */
  short: string;
  category: Category;
  hero: PhotoId;
  card: PhotoId;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  body: string[];
  projectTypes: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  estimator?: { href: string; label: string };
  beforeAfter?: string;
}

export const services: Service[] = [
  {
    slug: 'excavation',
    name: 'Residential Excavation',
    short: 'Excavation',
    category: 'excavation',
    hero: 'brecksville-pool-area-excavation',
    card: 'medina-boulder-retaining-wall-excavation',
    summary: 'Basements, footings, additions and utility trenches — dug to plan, with hauling and backfill handled.',
    metaTitle: 'Excavation Contractor in Akron, OH | Basements, Footings & Utilities',
    metaDescription:
      'Residential excavation in Akron and Northeast Ohio: basement and footing digs, additions, utility trenches and tight-access work around existing homes. Free estimates.',
    lede: 'Clean, on-spec digs for basements, footings, additions and utilities — with an owner on site, not just a foreman.',
    body: [
      'Everything you build afterward depends on the dig. Footings that land on undisturbed soil, trenches cut to the right depth and grade, and spoil that is managed instead of piled against your neighbor’s fence — that is the difference between a project that goes smoothly and one that fights you from the first pour.',
      'Edgewater works to the plans your builder or engineer provides. We coordinate utility locates before any machine moves, protect what needs protecting on the way in, and leave the site rough-graded and ready for the next trade.',
      'Our equipment ranges from compact machines that fit through a side yard to full-size excavators for open lots, so we can match the machine to the job instead of forcing the job around the machine.',
    ],
    projectTypes: [
      'Basement and foundation excavation for new homes',
      'Footings for additions, garages and sunrooms',
      'Utility trenching for water, sewer and electrical runs',
      'Tight-access digs around existing homes',
      'Pool area and outbuilding excavation',
      'Hauling, backfill and rough grade',
    ],
    benefits: [
      { title: 'Dug to the plan', text: 'Depths, elevations and footprints follow your engineered drawings, so the foundation crew isn’t fixing our work.' },
      { title: 'Locates before digging', text: 'We won’t dig before utility marks are confirmed. Ohio law requires a call to 811 at least two working days ahead — we handle it or confirm your builder has.' },
      { title: 'Spoil managed, not dumped', text: 'Excavated soil is stockpiled where it won’t block access, reused for backfill where suitable and hauled when it isn’t.' },
      { title: 'Property protected', text: 'We plan the access route, keep machines off what doesn’t need to be crossed and clean up at the end of every day.' },
    ],
    process: [
      { title: 'Site walk', text: 'We look at access, soil, slope, existing utilities and where spoil can go. You get a clear written scope.' },
      { title: 'Locates & layout', text: 'Utility marks are confirmed and the dig is laid out from the plans or your builder’s stakes.' },
      { title: 'Excavation', text: 'We dig to depth, check elevations as we go and keep the hole clean and safe for the next trade.' },
      { title: 'Backfill & rough grade', text: 'Once walls or lines are in and approved, we backfill in lifts and leave a rough grade that sheds water.' },
    ],
    faqs: [
      { q: 'How long does a typical residential excavation take?', a: 'Most single-family digs take one to three days depending on soil, depth and access. Additions and utility trenches are often a single day. Weather and inspections can shift the schedule, and we keep you updated if they do.' },
      { q: 'Do you handle permits?', a: 'We coordinate with your general contractor or builder on permits and utility locates. If you’re acting as your own GC, we’ll tell you what your local building department typically requires before work starts.' },
      { q: 'What happens to the dirt you dig out?', a: 'Good soil is often reused for backfill and grading on your property. Excess or unsuitable material is hauled away. We’ll spell out which applies in your estimate.' },
      { q: 'Can you dig next to my existing house?', a: 'Yes. Tight-access work around existing foundations is a regular part of what we do. It takes smaller machines and more care, and we plan the dig to avoid undermining existing footings.' },
    ],
    related: ['site-preparation', 'grading', 'drainage'],
    estimator: { href: '/estimators/grading-excavation', label: 'Excavation project questionnaire' },
    beforeAfter: 'medina-boulder-wall',
  },
  {
    slug: 'concrete-flatwork',
    name: 'Concrete Flatwork',
    short: 'Concrete',
    category: 'concrete',
    hero: 'richfield-concrete-sidewalk-pour',
    card: 'akron-covered-deck-concrete-patio',
    summary: 'Patios, walkways, porches and slabs — formed, reinforced and finished on a properly compacted base.',
    metaTitle: 'Concrete Contractor in Akron, OH | Patios, Walkways & Slabs',
    metaDescription:
      'Concrete flatwork in Akron and Northeast Ohio: patios, walkways, porches, shed and garage slabs. Compacted stone base, reinforcement and saw-cut control joints.',
    lede: 'Patios, walkways and slabs poured clean and finished to last through Northeast Ohio winters.',
    body: [
      'Concrete looks simple when it’s done right. Most cracked, heaved and sunken slabs aren’t bad concrete — they’re bad preparation. Soft soil left under the slab, too little stone, missing reinforcement or control joints in the wrong places all show up after the first few freeze-thaw cycles.',
      'Because Edgewater is an excavation company first, the ground work under your concrete gets the same attention as the finish on top. We excavate to the right depth, build and compact a stone base, set forms to drain water away from your home, and place control joints where the slab wants to crack.',
      'From a small trash-pad or porch to a full backyard patio, we pour and finish with our own crew and clean up before we leave.',
    ],
    projectTypes: [
      'Broom-finished and stamped patios',
      'Walkways and sidewalks',
      'Front porches and stoops',
      'Shed, garage and outbuilding slabs',
      'Trash-can and equipment pads',
      'Concrete steps',
    ],
    benefits: [
      { title: 'Base built first', text: 'Excavation, compacted stone and reinforcement are part of every pour — not upgrades.' },
      { title: 'Drains away from your home', text: 'Forms are set with slope so water runs off the slab and away from your foundation.' },
      { title: 'Cracks controlled', text: 'Saw-cut or tooled control joints are spaced so the slab cracks where we plan it to, not across the middle.' },
      { title: 'One crew start to finish', text: 'The people who dig your base are the people who pour and finish it.' },
    ],
    process: [
      { title: 'Measure & plan', text: 'We confirm the layout, elevations, door thresholds and where water needs to go.' },
      { title: 'Excavate & base', text: 'Topsoil and soft material come out, stone goes in and is compacted.' },
      { title: 'Form & reinforce', text: 'Forms are set to grade and reinforcement is placed before the pour.' },
      { title: 'Pour, finish & cure', text: 'Concrete is placed, finished, jointed and left to cure. We tell you exactly when you can walk and drive on it.' },
    ],
    faqs: [
      { q: 'Can you match an existing concrete color?', a: 'We can get close on integral colors and finishes, but concrete naturally varies batch to batch and weathers over time. We’ll show you what to expect before the pour.' },
      { q: 'When can I walk on new concrete?', a: 'Light foot traffic is usually fine after 24–48 hours depending on weather. We’ll give you specific timing for your pour, along with guidance for furniture and vehicles.' },
      { q: 'Will my concrete crack?', a: 'All concrete can develop hairline cracks. Proper base preparation, reinforcement and control joints keep cracking in planned locations and limit it. That preparation is where we put our effort.' },
      { q: 'Do you pour in cold weather?', a: 'Concrete needs protection from freezing while it cures. We schedule pours around the forecast and will recommend waiting if conditions would put the finish at risk.' },
    ],
    related: ['patios', 'driveways', 'retaining-walls'],
    estimator: { href: '/estimators/patio-designer', label: 'Design a patio & see pricing' },
  },
  {
    slug: 'patios',
    name: 'Stamped & Concrete Patios',
    short: 'Stamped Patios',
    category: 'patios',
    hero: 'medina-stamped-patio-firepit-gazebo',
    card: 'medina-stamped-patio-firepit-gazebo',
    summary: 'Broom-finished and stamped concrete patios with fire pits, seat walls, borders and steps.',
    metaTitle: 'Stamped Concrete Patios in Akron, OH | Patio Designer & Pricing',
    metaDescription:
      'Stamped and broom-finished concrete patios in Akron and Northeast Ohio. Design yours online with six stamp patterns, colors, borders, fire pits and steps, and see starting prices.',
    lede: 'A patio built around how you actually use your yard — designed online, priced up front and built on a proper base.',
    body: [
      'Edgewater installs concrete patios across Akron and Northeast Ohio, from clean broom-finished slabs to stamped concrete with the look of stone, slate or wood. Add a built-in fire pit, a contrasting stamped border, block seat walls or steps down from the door.',
      'Every patio starts the same way: excavation and site preparation, a compacted stone base, forms, steel reinforcement and 4-inch, 4,500 PSI concrete with control joints and a professional finish. Stamped patios are sealed. Those aren’t add-ons; they’re included in the starting price.',
      'Use the patio designer to choose a size, finish, pattern, color and upgrades and see a starting price immediately — no contact information required. When you’re ready, send the design with your quote request and we’ll confirm it on site.',
    ],
    projectTypes: [
      'Standard broom-finish patios',
      'Stamped patios — Ashlar Slate, Seamless Slate, Random Stone, Wood Plank, Cobblestone and Large Stone',
      'Built-in fire pits',
      'Block seat walls',
      'Decorative stamped borders',
      'Concrete steps and landings',
      'Removal of an old patio before the new pour',
    ],
    benefits: [
      { title: 'Know the price before we visit', text: 'Starting prices are published in the designer. No pressure, no sales call required.' },
      { title: 'Everything structural is included', text: 'Excavation, stone base, reinforcement, 4,500 PSI concrete, control joints and cleanup are in every starting price.' },
      { title: 'Designed for your layout', text: 'We work around doors, downspouts, decks and grade so the patio drains correctly and steps land where they should.' },
      { title: 'Sealed stamped finishes', text: 'Stamped patios are sealed to bring out the color and protect the surface.' },
    ],
    process: [
      { title: 'Design online', text: 'Choose size, finish and upgrades in the designer and see your starting price.' },
      { title: 'On-site consultation', text: 'We measure, check grade and access, confirm colors and patterns, and give you a final written price.' },
      { title: 'Prep & pour', text: 'Excavation, base, forms and reinforcement, then pour, stamp or broom, and joint.' },
      { title: 'Seal & cleanup', text: 'Stamped patios are sealed after curing; the yard is cleaned and restored around the edges.' },
    ],
    faqs: [
      { q: 'How much does a concrete patio cost?', a: 'Our starting prices begin at $3,500 for a 10 × 10 ft broom-finish patio and $4,750 for the same size in stamped concrete, under standard site conditions. Use the patio designer to see a starting price for your size and upgrades; the final price is confirmed after an on-site consultation.' },
      { q: 'Stamped or broom finish — which should I choose?', a: 'Broom finish is clean, slip-resistant and the most economical. Stamped concrete adds the look of stone, slate or wood and is sealed. Read our side-by-side comparison in the Resource Center if you’re undecided.' },
      { q: 'Can you remove my old patio first?', a: 'Yes. We break out and haul away existing concrete before the new pour. Removal starts at $6 per square foot in the designer.' },
      { q: 'How long until I can use my new patio?', a: 'Foot traffic is usually fine within a couple of days and furniture within about a week, depending on weather. Stamped patios are sealed once the concrete has cured enough. We’ll give you exact timing for your project.' },
    ],
    related: ['concrete-flatwork', 'retaining-walls', 'grading'],
    estimator: { href: '/estimators/patio-designer', label: 'Open the patio designer' },
  },
  {
    slug: 'driveways',
    name: 'Concrete & Gravel Driveways',
    short: 'Driveways',
    category: 'driveways',
    hero: 'bath-residential-concrete-driveway-aerial',
    card: 'brecksville-concrete-driveway-replacement',
    summary: 'Concrete driveway replacement and new gravel drives — tear-out, base, grading and pour.',
    metaTitle: 'Driveway Contractor in Akron, OH | Concrete & Gravel Driveways',
    metaDescription:
      'Concrete driveway replacement and gravel driveway installation in Akron and Northeast Ohio. Tear-out, excavation, compacted base and proper drainage. Free estimates.',
    lede: 'Driveways that stay flat, drain properly and survive Ohio winters — because the base underneath was done right.',
    body: [
      'A driveway carries more weight than anything else you’ll pour on your property, and it takes the worst of the freeze-thaw cycle and road salt. When driveways fail, it’s almost always from underneath: a thin or missing base, soft clay left in place, or water that has nowhere to go.',
      'Edgewater handles the whole job — breaking out and hauling the old driveway, excavating soft material, building and compacting the base, forming with proper pitch and pouring with the thickness the use demands. For gravel drives we excavate, lay the base in compacted lifts and crown the surface so water runs off instead of forming ruts.',
      'Need a walkway, parking pad or apron while we’re there? It is far more economical to add it to the same pour.',
    ],
    projectTypes: [
      'Concrete driveway replacement',
      'New concrete driveways',
      'Gravel driveway installation and regrading',
      'Driveway extensions and parking pads',
      'Walkways and aprons poured with the driveway',
      'Old driveway tear-out and haul-away',
    ],
    benefits: [
      { title: 'Full tear-out included', text: 'We break up and haul away the old driveway so you deal with one contractor.' },
      { title: 'Base sized for vehicles', text: 'Base depth and concrete thickness are chosen for what will drive on it — cars, trucks or equipment.' },
      { title: 'Water managed', text: 'Pitch and crown carry water off the driveway and away from the garage and foundation.' },
      { title: 'Concrete or gravel', text: 'We install both and will give you a straight answer on which fits your property and budget.' },
    ],
    process: [
      { title: 'Estimate', text: 'We measure, look at grade and drainage and talk about thickness, finish and add-ons.' },
      { title: 'Tear-out', text: 'The old surface is broken out and hauled away.' },
      { title: 'Excavate & base', text: 'Soft material is removed and stone base is placed and compacted in lifts.' },
      { title: 'Pour or surface', text: 'Concrete is formed, reinforced, poured and jointed — or gravel is spread, graded and compacted.' },
    ],
    faqs: [
      { q: 'How long before I can drive on a new concrete driveway?', a: 'Plan on staying off it with vehicles for about a week, longer in cool weather. We’ll give you specific timing based on your pour.' },
      { q: 'How thick should a concrete driveway be?', a: 'Four inches is common for passenger cars; five to six inches is better for heavier trucks, RVs or equipment. Base preparation matters as much as thickness.' },
      { q: 'Gravel or concrete?', a: 'Gravel costs less up front and suits long rural drives; concrete costs more but needs far less ongoing maintenance. Our gravel-vs-concrete guide walks through the tradeoffs for Ohio properties.' },
      { q: 'Can you fix a gravel driveway that keeps rutting?', a: 'Usually yes. Ruts and potholes are typically caused by a thin base or poor drainage. Regrading, adding base and re-crowning the surface often solves it.' },
    ],
    related: ['concrete-flatwork', 'grading', 'site-preparation'],
    estimator: { href: '/estimators/concrete-driveway', label: 'Concrete driveway estimator' },
  },
  {
    slug: 'grading',
    name: 'Grading & Yard Leveling',
    short: 'Grading',
    category: 'grading',
    hero: 'svc-grading-dozer',
    card: 'svc-grading-dozer',
    summary: 'Rough and finish grading, lot regrading and pad prep so water moves away from your foundation.',
    metaTitle: 'Yard Grading & Leveling in Akron, OH | Regrading Contractor',
    metaDescription:
      'Rough and finish grading, yard regrading, leveling and pad preparation in Akron and Northeast Ohio. Fix pooling water and slope ground away from your foundation.',
    lede: 'Proper slope and finish grade so water moves away from your foundation — not into it.',
    body: [
      'Bad grade is the most common cause of wet basements. When the ground around a house settles or was never sloped correctly, every rainstorm sends water toward the foundation instead of away from it. Low spots hold water, lawns stay soggy and mosquitoes move in.',
      'Edgewater regrades existing yards, levels ground after pool, deck or stump removal, and provides rough and finish grading for new construction. We set grade with equipment sized to the job, bring in or redistribute soil as needed, and finish with topsoil ready for seed or sod.',
      'Grading is often paired with drainage work. If regrading alone can’t solve a water problem, we’ll tell you and explain the options.',
    ],
    projectTypes: [
      'Regrading around existing homes',
      'Yard leveling after pool, deck or stump removal',
      'Rough and finish grading for new construction',
      'Pad preparation for sheds, garages and additions',
      'Topsoil placement for seed or sod',
      'Gravel driveway regrading',
    ],
    benefits: [
      { title: 'Water goes the right way', text: 'Ground is sloped away from the foundation so rain and snowmelt drain off your property.' },
      { title: 'Usable yard', text: 'Fewer soggy spots and a flatter, more usable lawn.' },
      { title: 'Ready for seed or sod', text: 'We finish with topsoil so the next step is planting, not more dirt work.' },
      { title: 'Honest diagnosis', text: 'If grading alone won’t solve the problem, we say so up front.' },
    ],
    process: [
      { title: 'Assess', text: 'We walk the lot, note where water comes from and where it collects, and check slope at the foundation.' },
      { title: 'Plan the grade', text: 'We set target elevations and decide whether soil needs to be added, moved or removed.' },
      { title: 'Cut, fill & compact', text: 'Soil is moved, compacted where needed and shaped to drain.' },
      { title: 'Finish grade', text: 'Topsoil goes down and is raked smooth for seed or sod.' },
    ],
    faqs: [
      { q: 'Can you fix water pooling near my foundation?', a: 'Usually, yes. We assess the lot, regrade so the ground slopes away from the house, and often pair grading with drainage work when the water source needs to be intercepted.' },
      { q: 'How much slope should the ground have away from my house?', a: 'A common guideline is about six inches of fall in the first ten feet away from the foundation, though your lot and local code may differ. We’ll check what’s achievable on your property.' },
      { q: 'How quickly can you level a yard?', a: 'Many residential leveling jobs take a day or less. One customer’s back and side yard were leveled after pool and stump removal in a couple of hours.' },
      { q: 'Do you seed or sod after grading?', a: 'We leave the area finish-graded with topsoil, ready for seed or sod. Ask about seeding when you request your estimate.' },
    ],
    related: ['drainage', 'site-preparation', 'land-clearing'],
    estimator: { href: '/estimators/grading-excavation', label: 'Grading project questionnaire' },
  },
  {
    slug: 'drainage',
    name: 'Drainage Solutions',
    short: 'Drainage',
    category: 'drainage',
    hero: 'medina-culvert-drainage-excavation',
    card: 'bath-yard-grading-drainage-excavation',
    summary: 'Culverts, trench drains and grading that stop standing water and keep it away from your home.',
    metaTitle: 'Yard Drainage Contractor in Akron, OH | Culverts & Standing Water',
    metaDescription:
      'Yard drainage solutions in Akron and Northeast Ohio: culvert installation, drainage trenches, regrading and standing-water fixes for wet yards and basements.',
    lede: 'Standing water, soggy lawns and wet basements have a cause. We find it and give the water somewhere to go.',
    body: [
      'Northeast Ohio’s heavy clay soils don’t absorb water quickly. Add a few inches of rain, a downspout that dumps beside the foundation or a neighbor’s lot that drains onto yours, and water sits for days.',
      'Every drainage fix starts with understanding where the water is coming from and where it can legally and practically go. Sometimes the answer is regrading. Sometimes it’s a culvert under a driveway, a trench to carry water to a ditch, or a combination.',
      'Edgewater handles the excavation, pipe and grading work, then restores the surface so the fix disappears into your yard.',
    ],
    projectTypes: [
      'Culvert installation and replacement',
      'Drainage trenches and swales',
      'Standing-water and low-spot correction',
      'Regrading to move water away from foundations',
      'Downspout and surface water routing',
      'Ditch cleanout and reshaping',
    ],
    benefits: [
      { title: 'Cause before cure', text: 'We diagnose where water comes from before recommending a fix.' },
      { title: 'Protects your foundation', text: 'Keeping water away from the house is the best defense against wet basements.' },
      { title: 'Excavation and grading in-house', text: 'The trenching, pipe and finish grade are done by one crew.' },
      { title: 'Surface restored', text: 'We backfill and grade so the lawn can recover.' },
    ],
    process: [
      { title: 'Observe the water', text: 'Photos or video during a storm help. We map the flow, low spots and outlets.' },
      { title: 'Design the fix', text: 'Grade, trench, culvert or a combination — with a discharge point that works.' },
      { title: 'Install', text: 'We excavate, set pipe or shape the swale, and backfill.' },
      { title: 'Restore', text: 'Disturbed areas are graded and left ready for seed.' },
    ],
    faqs: [
      { q: 'Do I need regrading or a drain?', a: 'If water is running toward your house across the surface, regrading is often the fix. If water is coming from higher ground, a neighbor’s lot, or the soil stays saturated, a drain or swale to intercept it may be needed. Often it’s both.' },
      { q: 'Where can the water go?', a: 'It needs to discharge somewhere appropriate — a ditch, storm system or a lower part of your property — without creating a problem for neighbors. We’ll discuss options during the estimate.' },
      { q: 'Can you replace a culvert under my driveway?', a: 'Yes. We excavate, set new pipe at the correct grade, backfill and restore the driveway surface.' },
      { q: 'Will drainage work tear up my yard?', a: 'There will be some disturbance where we trench, but we restore the grade afterward and the area recovers once it’s seeded.' },
    ],
    related: ['grading', 'excavation', 'site-preparation'],
    estimator: { href: '/estimators/grading-excavation', label: 'Drainage project questionnaire' },
  },
  {
    slug: 'site-preparation',
    name: 'Site Preparation',
    short: 'Site Prep',
    category: 'site-preparation',
    hero: 'akron-excavation-grade-prep-outbuilding',
    card: 'akron-excavation-grade-prep-outbuilding',
    summary: 'Clearing, rough grade and compacted pads that get your lot ready for a home, garage or addition.',
    metaTitle: 'Site Preparation Contractor in Akron, OH | Lot & Pad Prep',
    metaDescription:
      'Site preparation for new homes, garages, additions and outbuildings in Akron and Northeast Ohio: clearing, excavation, rough grading and compacted building pads.',
    lede: 'From raw lot to ready-to-build — clearing, cut and fill, and compacted pads that give the next trade a clean start.',
    body: [
      'Site preparation is everything that has to happen before a foundation or slab goes in: clearing vegetation and debris, stripping topsoil, cutting and filling to grade, compacting the building pad and creating access for trucks and equipment.',
      'Doing it right saves money down the line. A properly compacted pad prevents settling. A site graded to drain keeps the excavation from filling with water. A planned access route keeps concrete trucks from getting stuck.',
      'Edgewater can take a property from clearing through final grade, or handle just the stage you need for your builder.',
    ],
    projectTypes: [
      'Lot clearing and stripping for new construction',
      'Building pads for garages, pole barns and sheds',
      'Addition and sunroom site prep',
      'Construction access and staging areas',
      'Rough grading and final grading',
      'Pool area preparation',
    ],
    benefits: [
      { title: 'One contractor from clearing to grade', text: 'Fewer handoffs means fewer gaps and finger-pointing between trades.' },
      { title: 'Compacted, not just flattened', text: 'Pads are built in lifts and compacted so slabs and footings don’t settle.' },
      { title: 'Builder-friendly', text: 'We work from your plans and schedule and leave the site ready for the next trade.' },
      { title: 'Drainage considered early', text: 'We shape the site so water drains away during construction.' },
    ],
    process: [
      { title: 'Review plans & site', text: 'We review the plans, stakes and access and identify any clearing or soil issues.' },
      { title: 'Clear & strip', text: 'Vegetation and topsoil are removed and stockpiled or hauled.' },
      { title: 'Cut, fill & compact', text: 'The pad is built to elevation and compacted.' },
      { title: 'Hand off', text: 'The site is left rough-graded, accessible and ready for footings or slab.' },
    ],
    faqs: [
      { q: 'What’s the difference between rough grading and finish grading?', a: 'Rough grading shapes the site to approximate elevations during construction. Finish grading happens at the end, setting final slopes and placing topsoil for lawn or landscaping.' },
      { q: 'Can you prepare a site from clearing through final grade?', a: 'Yes. We can handle clearing, excavation, rough grade and final grade, or just the portions your builder needs.' },
      { q: 'How do you prepare a pad for a garage or shed?', a: 'We remove topsoil and soft material, place and compact base in lifts to the right elevation and square the pad to your layout.' },
      { q: 'Do I need a permit for site work?', a: 'It depends on your municipality and the scope. Many communities require permits for new structures and some grading. We’ll point you to the right department.' },
    ],
    related: ['land-clearing', 'excavation', 'grading'],
    estimator: { href: '/estimators/grading-excavation', label: 'Site prep questionnaire' },
  },
  {
    slug: 'land-clearing',
    name: 'Land Clearing',
    short: 'Land Clearing',
    category: 'site-preparation',
    hero: 'norton-lot-clearing-grading',
    card: 'norton-lot-clearing-grading',
    summary: 'Brush, small trees and stump removal to open up wooded lots, building sites and overgrown yards.',
    metaTitle: 'Land Clearing in Akron, OH | Lot, Brush & Stump Removal',
    metaDescription:
      'Land clearing for wooded and overgrown lots in Akron and Northeast Ohio: brush, small trees and stump removal, followed by grading so the property is ready to use or build.',
    lede: 'Open up wooded lots and overgrown yards — and leave ground that is graded, usable and ready for what comes next.',
    body: [
      'Many lots in Bath, Richfield, Hinckley and Norton are heavily wooded. Before you can build, add a driveway or simply use more of your yard, the brush, saplings and stumps have to go — and the ground they leave behind needs to be graded.',
      'Edgewater clears with equipment sized to your property, removes stumps that would interfere with construction or mowing, and finishes with a graded surface instead of a field of holes and roots.',
      'We’ll discuss what stays, what goes and what happens to cleared material before work begins.',
    ],
    projectTypes: [
      'Wooded lot clearing for new construction',
      'Brush and sapling removal',
      'Stump removal',
      'Fence-line and property-line clearing',
      'Clearing for driveways and access roads',
      'Post-clearing grading',
    ],
    benefits: [
      { title: 'Cleared and graded', text: 'We don’t leave you with a rutted, root-filled mess — the ground is graded when we leave.' },
      { title: 'Selective when needed', text: 'Tell us which trees to keep and we’ll work around them.' },
      { title: 'Ready for the next step', text: 'Clearing is planned with your future driveway, building or lawn in mind.' },
      { title: 'Local knowledge', text: 'We regularly work the wooded lots common across Bath, Richfield and Hinckley.' },
    ],
    process: [
      { title: 'Walk the property', text: 'We mark the clearing limits, trees to keep, access and any wet areas.' },
      { title: 'Clear', text: 'Brush and small trees are removed with equipment matched to the site.' },
      { title: 'Stumps & roots', text: 'Stumps are removed where they’d interfere with building, mowing or grading.' },
      { title: 'Grade', text: 'The cleared area is graded and left ready for seed, gravel or construction.' },
    ],
    faqs: [
      { q: 'What’s included in land clearing?', a: 'Typically removal of brush, small trees and stumps within the agreed area, followed by grading. Large tree felling may require a tree service; we’ll tell you if that applies.' },
      { q: 'How long does it take to clear a residential lot?', a: 'Small lots often take a day or two; larger or heavily wooded parcels take longer. Access, tree size and soil conditions all affect the schedule.' },
      { q: 'Do I need a permit to clear land?', a: 'Some municipalities regulate clearing, especially near wetlands, streams or on larger parcels. Check with your township or city; we’re happy to help you figure out who to call.' },
      { q: 'What happens to the cleared brush and stumps?', a: 'Options depend on the site and volume. We’ll explain how material will be handled in your estimate.' },
    ],
    related: ['site-preparation', 'grading', 'driveways'],
    estimator: { href: '/estimators/grading-excavation', label: 'Clearing project questionnaire' },
  },
  {
    slug: 'retaining-walls',
    name: 'Retaining Walls',
    short: 'Retaining Walls',
    category: 'retaining-walls',
    hero: 'medina-retaining-wall-patio-project',
    card: 'medina-retaining-wall-patio-project',
    summary: 'Boulder and block walls that hold back slopes, create level space and finish a landscape.',
    metaTitle: 'Retaining Walls in Akron, OH | Boulder & Block Walls',
    metaDescription:
      'Boulder and block retaining walls and seat walls in Akron and Northeast Ohio. Excavation, base preparation and drainage built in for walls that stay put.',
    lede: 'Boulder and block walls that turn a slope into usable space — with the excavation and drainage that keep them standing.',
    body: [
      'A retaining wall is a structure holding back tons of soil and water. The parts that matter most are the ones you never see: the excavated trench, the compacted base, the setback of each course and the drainage behind the wall.',
      'Edgewater excavates, prepares the base and sets natural sandstone boulders or segmental block, from low garden and seat walls to tiered boulder walls under decks. Because we’re an excavation company, the heavy lifting and dirt work are in-house.',
      'Walls are often part of a bigger project — a patio with seat walls, a leveled backyard or a regraded slope — and we can build them together.',
    ],
    projectTypes: [
      'Natural sandstone boulder walls',
      'Tiered boulder walls on slopes',
      'Segmental block retaining walls',
      'Block seat walls around patios',
      'Planting beds and terraced landscapes',
      'Walls paired with patios and grading',
    ],
    benefits: [
      { title: 'Built on a real base', text: 'Excavated and compacted base keeps walls from leaning and settling.' },
      { title: 'Drainage behind the wall', text: 'Water pressure is a wall’s biggest enemy; we plan for it.' },
      { title: 'Heavy material, handled', text: 'We have the machines to place large boulders precisely.' },
      { title: 'Part of the whole design', text: 'Walls tie into patios, steps and grade instead of being an afterthought.' },
    ],
    process: [
      { title: 'Design & layout', text: 'We discuss height, material, location and drainage, and confirm whether engineering is needed.' },
      { title: 'Excavate & base', text: 'The trench is dug and base stone is placed and compacted.' },
      { title: 'Build', text: 'Boulders or block are set course by course with backfill and drainage.' },
      { title: 'Finish', text: 'Caps, planting beds and final grade complete the wall.' },
    ],
    faqs: [
      { q: 'Boulder or block wall?', a: 'Natural boulders give a rugged, organic look and suit larger slopes. Segmental block offers clean lines and is common for seat walls and patio edges. We build both.' },
      { q: 'Does a retaining wall need a permit?', a: 'Taller walls often require permits and sometimes engineering. Requirements vary by municipality; we’ll help you determine what applies.' },
      { q: 'Why do retaining walls fail?', a: 'Most failures come from poor base preparation and water pressure building up behind the wall. Proper excavation, compaction and drainage prevent both.' },
      { q: 'Can you build seat walls around a patio?', a: 'Yes. Block seat walls are a popular addition to our stamped patios.' },
    ],
    related: ['patios', 'grading', 'excavation'],
    estimator: { href: '/estimators/grading-excavation', label: 'Retaining wall questionnaire' },
    beforeAfter: 'medina-boulder-wall',
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
