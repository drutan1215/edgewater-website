import type { ImageMetadata } from 'astro';

/**
 * PHOTO LIBRARY
 * All photos are real Edgewater job photos taken from the current website.
 * Files live in src/assets/photos/ — Astro converts them to AVIF/WebP at
 * build time and serves responsive sizes automatically.
 *
 * To add a photo: drop a .jpg into src/assets/photos/ and add an entry below.
 * `alt` should describe what is actually visible in the picture.
 */

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

function load(name: string): ImageMetadata {
  const mod = files[`../assets/photos/${name}.jpg`];
  if (!mod) throw new Error(`Missing photo: src/assets/photos/${name}.jpg`);
  return mod.default;
}

const meta = {
  'medina-stamped-patio-firepit-gazebo': 'Stamped concrete patio with a built-in round fire pit and curved seat wall under a black gazebo',
  'medina-boulder-retaining-wall-excavation': 'Compact excavator setting sandstone boulders for a retaining wall behind a two-story home',
  'medina-retaining-wall-patio-project': 'Finished tiered sandstone boulder retaining wall with landscaped bed beneath a white two-level deck',
  'patio-deck-retaining-wall': 'Completed boulder retaining wall and planting bed wrapping the base of an elevated deck',
  'richfield-backyard-retaining-wall-sitework': 'Bobcat compact excavator working among sandstone boulders in a backyard retaining wall site',
  'svc-excavation-bobcat': 'Bobcat compact excavator staged beside stacked boulders during backyard sitework',
  'medina-culvert-drainage-excavation': 'Bobcat excavator digging a roadside trench next to a utility pole with black corrugated culvert pipe',
  'bath-yard-grading-drainage-excavation': 'Tracked skid steer grading a wooded backyard beside a red outbuilding with drainage fittings in the foreground',
  'brecksville-pool-area-excavation': 'Tracked skid steer excavating a cleared, wooded backyard area for a pool',
  'norton-lot-clearing-grading': 'Cleared and rough-graded wooded lot with a tracked skid steer at the tree line',
  'svc-grading-dozer': 'CAT bulldozer beside a freshly fine-graded open field with plastic sheeting in the foreground',
  'hinckley-gravel-driveway-grading': 'Operator’s view from a compact loader spreading and grading crushed gravel for a driveway',
  'akron-excavation-grade-prep-outbuilding': 'Graded and track-marked soil pad prepared beside a newly sheathed outbuilding with a compact excavator',
  'kristen-cer-graded-pad-finish': 'Leveled backyard where an above-ground pool was removed, with fresh soil and a tractor mower nearby',
  'kristen-cer-yard-restoration': 'Restored and leveled side yard after pool and stump removal, with grass returning around the graded area',
  'akron-concrete-driveway-installation': 'New broom-finished concrete slab with curved edge in a backyard beside a detached garage',
  'bath-concrete-driveway-aerial': 'Aerial view of a long new concrete driveway running from the street to a ranch home',
  'bath-residential-concrete-driveway-aerial': 'Low aerial view of a new concrete driveway and walkway through a striped lawn',
  'bath-residential-driveway-replacement': 'Replaced concrete driveway leading to a two-car garage on a Cape Cod style home',
  'brecksville-concrete-driveway-replacement': 'Wide new concrete driveway and apron at a two-car garage beside a white colonial home',
  'norton-concrete-driveway-installation': 'Fresh concrete slab extending from a dark gray detached garage along a white vinyl fence',
  'akron-concrete-patio-installation': 'Rectangular broom-finished concrete patio at the back of a single-story home',
  'akron-covered-deck-concrete-patio': 'Curved concrete patio under and around a covered two-level deck on a gray home',
  'richfield-covered-patio-flatwork': 'Concrete patio poured beneath a white covered deck and staircase',
  'broom-patio-covered-deck': 'Broom-finished concrete patio wrapping the base of a covered deck',
  'wadsworth-concrete-patio-flatwork': 'New concrete pad at the rear door of a two-story home with a small step',
  'hinckley-concrete-patio-installation': 'Freshly poured, still-curing concrete patio along the back of a white two-story home',
  'richfield-concrete-sidewalk-pour': 'Crew finishing a fresh concrete pour at the back of a house under construction',
  'avon-concrete-patio-steps-installation': 'Formed concrete steps and patio being prepared for a pour behind a three-story home',
  'bath-stamped-patio-seat-walls': 'Tan stamped concrete patio with block seat walls and steps beside a white home',
  'north-olmsted-patio-walkway-hardscape': 'Stamped patio with block seat wall and steps leading up to the back door of a home',
  'akron-stamped-concrete-patio-seatwall': 'Gray stamped concrete patio with a block seat wall between a brick home and a wood fence',
  'akron-stamped-patio-brick-home': 'Charcoal stamped concrete patio with a raised border wall beside a red brick home',
  'hetzel-stamped-patio-seat-walls': 'Light stamped concrete patio framed by block seat walls with saw-cut control joints',
  'hetzel-stamped-patio-corner': 'Corner of a stamped concrete patio where two block seat walls meet',
  'hetzel-stamped-patio-seat-wall-detail': 'Close view of a block seat wall cap and the textured stamped concrete surface',
  'stamped-patio-house-grill': 'Textured stamped concrete patio beside a dark-sided home with a black metal fence',
} as const;

export type PhotoId = keyof typeof meta;

export interface Photo {
  id: PhotoId;
  src: ImageMetadata;
  alt: string;
}

export function photo(id: PhotoId): Photo {
  return { id, src: load(id), alt: meta[id] };
}

export const allPhotoIds = Object.keys(meta) as PhotoId[];
