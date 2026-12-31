import type { PhotoId } from './photos';
import type { Category } from './services';

/**
 * PROJECT PORTFOLIO
 * Each entry generates a case study at /gallery/<slug>.
 *
 * Only facts that are known are filled in. Locations come from the captions
 * on the current website. Optional fields (objectives, conditions, outcome,
 * duration) render only when filled in — add them as Edgewater supplies
 * details. Never invent them.
 *
 * `featured: true` shows the project on the homepage.
 */

export interface Project {
  slug: string;
  title: string;
  /** City as captioned on the current site. */
  city?: string;
  categories: Category[];
  /** Related service page slugs */
  services: string[];
  cover: PhotoId;
  photos: { id: PhotoId; stage?: 'before' | 'during' | 'after' }[];
  summary: string;
  scope: string[];
  objectives?: string;
  conditions?: string;
  workPerformed?: string;
  outcome?: string;
  /** Name of a review in reviews.ts that relates to this project */
  review?: string;
  beforeAfter?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'medina-stamped-patio-fire-pit',
    title: 'Stamped Patio with Built-In Fire Pit',
    city: 'Medina',
    categories: ['patios', 'concrete'],
    services: ['patios', 'concrete-flatwork'],
    cover: 'medina-stamped-patio-firepit-gazebo',
    photos: [{ id: 'medina-stamped-patio-firepit-gazebo', stage: 'after' }],
    summary: 'A stamped concrete patio with a round built-in fire pit and curved seat wall, sized to fit a gazebo alongside.',
    scope: ['Stamped concrete patio', 'Built-in fire pit', 'Curved block seat wall'],
    featured: true,
  },
  {
    slug: 'medina-boulder-retaining-wall',
    title: 'Tiered Boulder Retaining Wall',
    city: 'Medina',
    categories: ['retaining-walls', 'excavation'],
    services: ['retaining-walls', 'excavation'],
    cover: 'medina-retaining-wall-patio-project',
    photos: [
      { id: 'medina-boulder-retaining-wall-excavation', stage: 'during' },
      { id: 'medina-retaining-wall-patio-project', stage: 'after' },
      { id: 'patio-deck-retaining-wall', stage: 'after' },
    ],
    summary: 'Natural sandstone boulders set in tiers to hold the slope beneath a two-level deck, finished with a landscaped planting bed.',
    scope: ['Excavation and base preparation', 'Sandstone boulder placement', 'Tiered wall and boulder steps', 'Planting bed preparation'],
    beforeAfter: 'medina-boulder-wall',
    featured: true,
  },
  {
    slug: 'stamped-patio-seat-walls',
    title: 'Stamped Patio with Block Seat Walls',
    categories: ['patios', 'concrete', 'retaining-walls'],
    services: ['patios', 'retaining-walls'],
    cover: 'hetzel-stamped-patio-seat-walls',
    photos: [
      { id: 'hetzel-stamped-patio-seat-walls', stage: 'after' },
      { id: 'hetzel-stamped-patio-corner', stage: 'after' },
      { id: 'hetzel-stamped-patio-seat-wall-detail', stage: 'after' },
    ],
    summary: 'A light-toned stamped concrete patio framed on two sides by block seat walls, with saw-cut control joints.',
    scope: ['Stamped concrete patio', 'Block seat walls with caps', 'Control joints'],
    review: 'Robert Hetzel',
    featured: true,
  },
  {
    slug: 'pool-removal-yard-leveling',
    title: 'Yard Leveling After Pool & Stump Removal',
    categories: ['grading'],
    services: ['grading', 'site-preparation'],
    cover: 'kristen-cer-graded-pad-finish',
    photos: [
      { id: 'kristen-cer-graded-pad-finish', stage: 'after' },
      { id: 'kristen-cer-yard-restoration', stage: 'after' },
    ],
    summary: 'Back and side yards leveled after a 27-foot pool and two large tree stumps were removed.',
    scope: ['Fill and leveling of pool footprint', 'Stump-hole fill', 'Back and side yard grading'],
    objectives: 'The homeowners had removed a 27 ft pool and two large tree stumps, which left large holes and uneven ground.',
    conditions: 'Large depressions where the pool and stumps had been, across both the back and side yard.',
    outcome: 'Both yards were leveled in a couple of hours, according to the homeowner’s review.',
    review: 'Kristen Cer',
    featured: true,
  },
  {
    slug: 'bath-concrete-driveway',
    title: 'Long Concrete Driveway & Walkway',
    city: 'Bath',
    categories: ['driveways', 'concrete'],
    services: ['driveways', 'concrete-flatwork'],
    cover: 'bath-residential-concrete-driveway-aerial',
    photos: [
      { id: 'bath-residential-concrete-driveway-aerial', stage: 'after' },
      { id: 'bath-concrete-driveway-aerial', stage: 'after' },
    ],
    summary: 'A long new concrete driveway running from the street to the house, with an attached walkway.',
    scope: ['Concrete driveway', 'Walkway'],
    featured: true,
  },
  {
    slug: 'medina-culvert-drainage',
    title: 'Culvert & Drainage Excavation',
    city: 'Medina',
    categories: ['drainage', 'excavation'],
    services: ['drainage', 'excavation'],
    cover: 'medina-culvert-drainage-excavation',
    photos: [{ id: 'medina-culvert-drainage-excavation', stage: 'during' }],
    summary: 'Roadside trench excavation and corrugated culvert pipe installation to carry water past a driveway.',
    scope: ['Trench excavation', 'Culvert pipe installation', 'Backfill'],
    featured: true,
  },
  {
    slug: 'bath-driveway-replacement',
    title: 'Driveway Replacement',
    city: 'Bath',
    categories: ['driveways', 'concrete'],
    services: ['driveways'],
    cover: 'bath-residential-driveway-replacement',
    photos: [{ id: 'bath-residential-driveway-replacement', stage: 'after' }],
    summary: 'Replacement concrete driveway leading to a two-car garage.',
    scope: ['Driveway tear-out', 'Concrete driveway'],
  },
  {
    slug: 'brecksville-driveway',
    title: 'Concrete Driveway Replacement',
    city: 'Brecksville',
    categories: ['driveways', 'concrete'],
    services: ['driveways'],
    cover: 'brecksville-concrete-driveway-replacement',
    photos: [{ id: 'brecksville-concrete-driveway-replacement', stage: 'after' }],
    summary: 'A wide concrete driveway and apron poured at a two-car garage.',
    scope: ['Concrete driveway', 'Apron'],
  },
  {
    slug: 'norton-concrete-driveway',
    title: 'Concrete Driveway at Detached Garage',
    city: 'Norton',
    categories: ['driveways', 'concrete'],
    services: ['driveways'],
    cover: 'norton-concrete-driveway-installation',
    photos: [{ id: 'norton-concrete-driveway-installation', stage: 'after' }],
    summary: 'New concrete extending from a detached garage along the property fence line.',
    scope: ['Concrete driveway / pad'],
  },
  {
    slug: 'hinckley-gravel-driveway',
    title: 'Gravel Driveway Grading',
    city: 'Hinckley',
    categories: ['driveways', 'grading'],
    services: ['driveways', 'grading'],
    cover: 'hinckley-gravel-driveway-grading',
    photos: [{ id: 'hinckley-gravel-driveway-grading', stage: 'during' }],
    summary: 'Crushed gravel spread and graded for a driveway, seen from the operator’s seat.',
    scope: ['Gravel placement', 'Driveway grading'],
  },
  {
    slug: 'akron-stamped-patio-brick-home',
    title: 'Charcoal Stamped Patio',
    city: 'Akron',
    categories: ['patios', 'concrete'],
    services: ['patios'],
    cover: 'akron-stamped-patio-brick-home',
    photos: [
      { id: 'akron-stamped-patio-brick-home', stage: 'after' },
      { id: 'akron-stamped-concrete-patio-seatwall', stage: 'after' },
    ],
    summary: 'A charcoal stamped concrete patio with a raised border wall, fitted between a brick home and a fence.',
    scope: ['Stamped concrete patio', 'Seat / border wall'],
  },
  {
    slug: 'bath-stamped-patio-seat-walls',
    title: 'Stamped Patio, Seat Walls & Steps',
    city: 'Bath',
    categories: ['patios', 'concrete', 'retaining-walls'],
    services: ['patios', 'retaining-walls'],
    cover: 'bath-stamped-patio-seat-walls',
    photos: [
      { id: 'bath-stamped-patio-seat-walls', stage: 'after' },
      { id: 'north-olmsted-patio-walkway-hardscape', stage: 'after' },
    ],
    summary: 'A tan stamped patio enclosed by block seat walls, with steps up to the back door.',
    scope: ['Stamped concrete patio', 'Block seat walls', 'Steps'],
  },
  {
    slug: 'akron-covered-deck-patio',
    title: 'Concrete Patio Under a Covered Deck',
    city: 'Akron',
    categories: ['patios', 'concrete'],
    services: ['concrete-flatwork', 'patios'],
    cover: 'akron-covered-deck-concrete-patio',
    photos: [
      { id: 'akron-covered-deck-concrete-patio', stage: 'after' },
      { id: 'broom-patio-covered-deck', stage: 'after' },
      { id: 'richfield-covered-patio-flatwork', stage: 'after' },
    ],
    summary: 'A curved broom-finished concrete patio poured beneath and around a covered two-level deck.',
    scope: ['Broom-finish concrete patio', 'Curved edge forming'],
  },
  {
    slug: 'akron-concrete-patio',
    title: 'Broom-Finish Backyard Patio',
    city: 'Akron',
    categories: ['patios', 'concrete'],
    services: ['concrete-flatwork', 'patios'],
    cover: 'akron-concrete-patio-installation',
    photos: [{ id: 'akron-concrete-patio-installation', stage: 'after' }],
    summary: 'A rectangular broom-finished patio across the back of a single-story home.',
    scope: ['Broom-finish concrete patio'],
  },
  {
    slug: 'akron-backyard-slab',
    title: 'Curved Concrete Slab',
    city: 'Akron',
    categories: ['concrete', 'driveways'],
    services: ['concrete-flatwork', 'driveways'],
    cover: 'akron-concrete-driveway-installation',
    photos: [{ id: 'akron-concrete-driveway-installation', stage: 'after' }],
    summary: 'A new broom-finished slab with a sweeping curved edge beside a detached garage.',
    scope: ['Concrete slab'],
  },
  {
    slug: 'hinckley-concrete-patio',
    title: 'Backyard Concrete Patio',
    city: 'Hinckley',
    categories: ['patios', 'concrete'],
    services: ['concrete-flatwork', 'patios'],
    cover: 'hinckley-concrete-patio-installation',
    photos: [{ id: 'hinckley-concrete-patio-installation', stage: 'during' }],
    summary: 'A freshly poured concrete patio along the back of a two-story home, shown while curing.',
    scope: ['Concrete patio'],
  },
  {
    slug: 'wadsworth-concrete-pad',
    title: 'Rear-Entry Concrete Pad',
    city: 'Wadsworth',
    categories: ['concrete'],
    services: ['concrete-flatwork'],
    cover: 'wadsworth-concrete-patio-flatwork',
    photos: [{ id: 'wadsworth-concrete-patio-flatwork', stage: 'after' }],
    summary: 'A concrete pad at the rear door of a two-story home.',
    scope: ['Concrete pad'],
  },
  {
    slug: 'richfield-concrete-pour',
    title: 'New-Construction Concrete Pour',
    city: 'Richfield',
    categories: ['concrete'],
    services: ['concrete-flatwork'],
    cover: 'richfield-concrete-sidewalk-pour',
    photos: [{ id: 'richfield-concrete-sidewalk-pour', stage: 'during' }],
    summary: 'The crew finishing a fresh pour at the back of a home under construction.',
    scope: ['Concrete flatwork'],
  },
  {
    slug: 'avon-patio-and-steps',
    title: 'Patio & Concrete Steps',
    city: 'Avon',
    categories: ['patios', 'concrete'],
    services: ['concrete-flatwork', 'patios'],
    cover: 'avon-concrete-patio-steps-installation',
    photos: [{ id: 'avon-concrete-patio-steps-installation', stage: 'during' }],
    summary: 'Forms set for a patio and multi-step concrete stairs behind a three-story home.',
    scope: ['Concrete patio', 'Formed concrete steps'],
  },
  {
    slug: 'richfield-retaining-wall-sitework',
    title: 'Backyard Retaining Wall Sitework',
    city: 'Richfield',
    categories: ['retaining-walls', 'excavation', 'site-preparation'],
    services: ['retaining-walls', 'site-preparation'],
    cover: 'richfield-backyard-retaining-wall-sitework',
    photos: [
      { id: 'richfield-backyard-retaining-wall-sitework', stage: 'during' },
      { id: 'svc-excavation-bobcat', stage: 'during' },
    ],
    summary: 'Compact excavator work placing sandstone boulders for a backyard retaining wall.',
    scope: ['Excavation', 'Boulder placement'],
  },
  {
    slug: 'bath-yard-grading-drainage',
    title: 'Yard Grading & Drainage',
    city: 'Bath',
    categories: ['grading', 'drainage'],
    services: ['grading', 'drainage'],
    cover: 'bath-yard-grading-drainage-excavation',
    photos: [{ id: 'bath-yard-grading-drainage-excavation', stage: 'during' }],
    summary: 'Tracked skid steer grading a wooded backyard with drainage work in progress.',
    scope: ['Yard grading', 'Drainage excavation'],
  },
  {
    slug: 'brecksville-pool-excavation',
    title: 'Pool Area Excavation',
    city: 'Brecksville',
    categories: ['excavation', 'site-preparation'],
    services: ['excavation', 'site-preparation'],
    cover: 'brecksville-pool-area-excavation',
    photos: [{ id: 'brecksville-pool-area-excavation', stage: 'during' }],
    summary: 'Excavation of a cleared, wooded backyard to prepare the area for a pool.',
    scope: ['Pool area excavation'],
  },
  {
    slug: 'norton-lot-clearing',
    title: 'Lot Clearing & Grading',
    city: 'Norton',
    categories: ['site-preparation', 'grading'],
    services: ['land-clearing', 'grading'],
    cover: 'norton-lot-clearing-grading',
    photos: [{ id: 'norton-lot-clearing-grading', stage: 'after' }],
    summary: 'A wooded lot cleared and rough-graded, opening up usable ground at the tree line.',
    scope: ['Brush and tree clearing', 'Rough grading'],
  },
  {
    slug: 'akron-outbuilding-site-prep',
    title: 'Outbuilding Site Prep & Grade',
    city: 'Akron',
    categories: ['site-preparation', 'excavation', 'grading'],
    services: ['site-preparation', 'excavation'],
    cover: 'akron-excavation-grade-prep-outbuilding',
    photos: [{ id: 'akron-excavation-grade-prep-outbuilding', stage: 'during' }],
    summary: 'Grade preparation beside a newly framed outbuilding using a compact excavator.',
    scope: ['Excavation', 'Grade preparation'],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsForService(slug: string) {
  return projects.filter((p) => p.services.includes(slug));
}

export function projectsForCity(city: string) {
  return projects.filter((p) => p.city === city);
}

/**
 * BEFORE / AFTER PAIRS — reusable on service pages and project pages.
 * Use honest stage labels: if the "before" shot is mid-construction, say "During".
 */
export const beforeAfterPairs: Record<
  string,
  { before: PhotoId; after: PhotoId; beforeLabel: string; afterLabel: string; caption: string; project?: string }
> = {
  'medina-boulder-wall': {
    before: 'medina-boulder-retaining-wall-excavation',
    after: 'medina-retaining-wall-patio-project',
    beforeLabel: 'During',
    afterLabel: 'After',
    caption: 'Medina — boulders staged and set on an excavated slope, then the finished tiered wall and planting bed.',
    project: 'medina-boulder-retaining-wall',
  },
};
