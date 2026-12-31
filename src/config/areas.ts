import type { PhotoId } from './photos';

/**
 * SERVICE AREAS
 * `pages` generate /areas/<slug>. `alsoServing` are listed on /areas only.
 * Communities, neighborhoods and focus notes come from the current site.
 * To add a community page: copy an entry, write genuinely local content,
 * and (optionally) tag projects in projects.ts with the same `city` name.
 */

export interface Area {
  slug: string;
  name: string; // must match `city` in projects.ts
  county: string;
  hero: PhotoId;
  metaDescription: string;
  headline: string;
  intro: string[];
  neighborhoods: string[];
  propertyNotes: { title: string; text: string }[];
  focusServices: string[]; // service slugs
  nearby: string[]; // area slugs
}

export const areas: Area[] = [
  {
    slug: 'akron',
    name: 'Akron',
    county: 'Summit County',
    hero: 'akron-stamped-patio-brick-home',
    metaDescription:
      'Akron-based excavation and concrete contractor. Patios, driveways, grading, drainage and site prep in West Akron, Highland Square, Merriman Valley, Firestone Park and Goodyear Heights.',
    headline: 'Excavation & Concrete in Akron, OH',
    intro: [
      'Edgewater is based in Akron, and we work across the city every week. That means short drive times, flexible scheduling and a crew that already knows the conditions on Akron properties.',
      'Much of Akron’s housing was built in the early and mid-1900s on compact city lots. Those properties come with their own set of challenges: tight side yards, detached garages reached by narrow drives, old concrete that has heaved and settled for decades, and grading that has slowly turned back toward the house.',
    ],
    neighborhoods: ['West Akron', 'Highland Square', 'Merriman Valley', 'Firestone Park', 'Goodyear Heights'],
    propertyNotes: [
      { title: 'Tight access', text: 'Many Akron lots only allow access through a side yard or narrow driveway. Our compact machines fit where full-size equipment can’t, keeping lawn and landscaping damage to a minimum.' },
      { title: 'Aging concrete', text: 'Decades-old driveways, walks and patios are common candidates for tear-out and replacement. Removal and haul-away are part of our scope.' },
      { title: 'Settled grade', text: 'Older homes often have soil that has settled toward the foundation. Regrading is one of the most cost-effective fixes for damp basements.' },
      { title: 'Patios on small lots', text: 'A well-planned stamped patio with a seat wall can turn a small city backyard into usable outdoor space.' },
    ],
    focusServices: ['patios', 'driveways', 'grading', 'drainage', 'excavation', 'concrete-flatwork'],
    nearby: ['bath', 'norton', 'richfield'],
  },
  {
    slug: 'bath',
    name: 'Bath',
    county: 'Summit County',
    hero: 'bath-concrete-driveway-aerial',
    metaDescription:
      'Excavation, long concrete driveways, grading, drainage and patios on Bath Township’s larger residential lots, including Ghent, Yellow Creek and the Granger Road corridor.',
    headline: 'Excavation & Concrete in Bath, OH',
    intro: [
      'Bath’s larger residential lots are a great fit for our crews. Bigger properties mean longer driveways, more ground to grade and more room for an outdoor living space done properly.',
      'They also mean more water to manage. Wooded slopes and long runs of lawn can send a surprising amount of runoff toward a house or across a drive. We regularly combine driveway, grading and drainage work on Bath properties so the whole site works together.',
    ],
    neighborhoods: ['Ghent', 'Yellow Creek', 'Granger Road corridor'],
    propertyNotes: [
      { title: 'Long driveways', text: 'Long concrete driveways need a consistent base and proper pitch along their whole length. Replacing one is a larger job, so it pays to get the base right.' },
      { title: 'Wooded, sloped lots', text: 'Clearing, grading and drainage are often needed before a patio, addition or outbuilding can go in.' },
      { title: 'Runoff management', text: 'Swales, culverts and regrading keep water from crossing the drive or reaching the foundation.' },
      { title: 'Room for outdoor living', text: 'Stamped patios with seat walls and fire pits suit Bath’s larger backyards.' },
    ],
    focusServices: ['driveways', 'grading', 'drainage', 'patios', 'land-clearing'],
    nearby: ['akron', 'richfield', 'medina'],
  },
  {
    slug: 'medina',
    name: 'Medina',
    county: 'Medina County',
    hero: 'medina-stamped-patio-firepit-gazebo',
    metaDescription:
      'Patios, retaining walls, drainage and excavation in Medina, OH — from historic homes near the square to newer subdivisions in Weymouth and the Lafayette Township edges.',
    headline: 'Excavation & Concrete in Medina, OH',
    intro: [
      'From historic homes near the square to newer subdivisions on the edges of town, Medina properties call for different approaches. Older homes often need careful work around established landscaping and aging concrete; newer builds frequently need grading, walls and patios to finish what the builder left behind.',
      'Some of our most involved projects are in Medina, including a tiered boulder retaining wall beneath a two-level deck, a stamped patio with a built-in fire pit and roadside culvert drainage work.',
    ],
    neighborhoods: ['Downtown Medina', 'Weymouth', 'Lafayette Township edges'],
    propertyNotes: [
      { title: 'Finishing newer builds', text: 'New-construction lots often have walkout basements and steep grade behind the house. Boulder walls and regrading create usable, level space.' },
      { title: 'Historic properties', text: 'Older homes near the square need careful access planning and concrete that suits the character of the house.' },
      { title: 'Drainage & culverts', text: 'Roadside ditches and driveway culverts are common in the outer parts of town and township.' },
      { title: 'Outdoor living', text: 'Fire pits, seat walls and stamped finishes are popular upgrades on Medina patios.' },
    ],
    focusServices: ['patios', 'retaining-walls', 'drainage', 'excavation', 'grading'],
    nearby: ['wadsworth', 'hinckley', 'bath'],
  },
  {
    slug: 'richfield',
    name: 'Richfield',
    county: 'Summit County',
    hero: 'richfield-backyard-retaining-wall-sitework',
    metaDescription:
      'Clearing, grading, drainage, retaining walls and concrete for Richfield’s wooded lots, including Richfield Village and the Brecksville Road corridor.',
    headline: 'Excavation & Site Work in Richfield, OH',
    intro: [
      'Richfield’s wooded lots often need clearing, grading and drainage work before anything else can happen. Mature trees, roots and natural slopes make for beautiful properties — and more involved site work.',
      'We help Richfield homeowners open up usable yard space, add retaining walls on slopes, correct drainage and pour patios and walks once the ground is right.',
    ],
    neighborhoods: ['Richfield Village', 'Brecksville Road corridor'],
    propertyNotes: [
      { title: 'Wooded lots', text: 'Clearing brush and saplings, removing stumps and grading the result is often step one.' },
      { title: 'Slopes', text: 'Retaining walls and terracing create level space for patios and lawns.' },
      { title: 'Water from higher ground', text: 'Wooded slopes can push water toward a house. Drainage and regrading redirect it.' },
      { title: 'New construction', text: 'Site prep and concrete for new homes and additions.' },
    ],
    focusServices: ['land-clearing', 'grading', 'drainage', 'retaining-walls', 'concrete-flatwork'],
    nearby: ['brecksville', 'bath', 'akron'],
  },
  {
    slug: 'brecksville',
    name: 'Brecksville',
    county: 'Cuyahoga County',
    hero: 'brecksville-concrete-driveway-replacement',
    metaDescription:
      'Clean concrete driveway tear-outs and replacements, pool area excavation and grading for Brecksville homeowners near the Brecksville Reservation and Royalview.',
    headline: 'Driveways, Excavation & Grading in Brecksville, OH',
    intro: [
      'Brecksville homeowners trust us for clean driveway tear-outs and replacements, done with care for established lawns and landscaping.',
      'We also handle excavation for pools and additions on Brecksville’s wooded lots, along with the grading and drainage work that follows.',
    ],
    neighborhoods: ['Brecksville Reservation area', 'Royalview'],
    propertyNotes: [
      { title: 'Driveway replacement', text: 'Old driveways are broken out, hauled away and replaced on a properly compacted base.' },
      { title: 'Pool and addition excavation', text: 'We’ve excavated pool areas on cleared, wooded Brecksville lots.' },
      { title: 'Protecting established properties', text: 'Mature landscaping is protected with planned access routes and smaller machines where needed.' },
      { title: 'Grading on slopes', text: 'Wooded, sloped lots benefit from grading that sheds water away from the home.' },
    ],
    focusServices: ['driveways', 'excavation', 'grading', 'concrete-flatwork'],
    nearby: ['richfield', 'bath'],
  },
  {
    slug: 'wadsworth',
    name: 'Wadsworth',
    county: 'Medina County',
    hero: 'wadsworth-concrete-patio-flatwork',
    metaDescription:
      'Concrete patios, garage pads, site prep and drainage tune-ups for newer builds and established homes in Wadsworth, OH, including downtown and the Western Reserve corridor.',
    headline: 'Concrete & Site Work in Wadsworth, OH',
    intro: [
      'Wadsworth projects often involve newer builds, garage pads and drainage tune-ups. New homes frequently need patios, walks and grade corrections once the builder is done; established homes need tear-outs and fixes for water that has found its way to the foundation.',
      'Our crews handle the concrete, the site prep underneath it and the grading around it.',
    ],
    neighborhoods: ['Downtown Wadsworth', 'Western Reserve corridor'],
    propertyNotes: [
      { title: 'Newer builds', text: 'Patios, walks and rear-entry pads that finish a new home.' },
      { title: 'Garage and shed pads', text: 'Compacted, properly sized pads for garages and outbuildings.' },
      { title: 'Drainage tune-ups', text: 'Regrading and redirecting water away from foundations.' },
      { title: 'Concrete replacement', text: 'Tear-out and replacement of older walks, patios and driveways.' },
    ],
    focusServices: ['concrete-flatwork', 'patios', 'site-preparation', 'drainage', 'grading'],
    nearby: ['medina', 'norton'],
  },
  {
    slug: 'norton',
    name: 'Norton',
    county: 'Summit County',
    hero: 'norton-lot-clearing-grading',
    metaDescription:
      'Driveways, drainage, lot clearing and full yard regrading in Norton, OH. Concrete and gravel driveways and site work from an Akron-based contractor.',
    headline: 'Driveways, Clearing & Grading in Norton, OH',
    intro: [
      'Between Akron and Wadsworth, Norton mixes established neighborhoods with larger, partly wooded parcels. Our Norton work centers on driveways, drainage and full yard regrading — plus clearing lots that have grown in.',
      'Recent Norton projects include a concrete driveway at a detached garage and clearing and rough grading of a wooded lot.',
    ],
    neighborhoods: [],
    propertyNotes: [
      { title: 'Driveways', text: 'Concrete and gravel driveways, extensions and pads for detached garages.' },
      { title: 'Lot clearing', text: 'Clearing brush and small trees and grading the ground for use.' },
      { title: 'Full yard regrading', text: 'Reshaping yards so water drains away from the house and low spots disappear.' },
      { title: 'Drainage', text: 'Ditches, culverts and swales for properties that hold water.' },
    ],
    focusServices: ['driveways', 'land-clearing', 'grading', 'drainage'],
    nearby: ['akron', 'wadsworth'],
  },
  {
    slug: 'hinckley',
    name: 'Hinckley',
    county: 'Medina County',
    hero: 'hinckley-gravel-driveway-grading',
    metaDescription:
      'Excavation, land clearing, gravel driveways, grading and concrete patios across Hinckley Township’s larger residential lots.',
    headline: 'Excavation, Clearing & Grading in Hinckley, OH',
    intro: [
      'Hinckley’s larger, rural residential lots call for excavation, clearing and grading on a bigger scale than a typical suburban yard. Long gravel driveways, wooded parcels and open ground that needs shaping are all common.',
      'We’ve graded gravel driveways and poured concrete patios in Hinckley, and handle the clearing and site prep that larger properties need.',
    ],
    neighborhoods: [],
    propertyNotes: [
      { title: 'Gravel driveways', text: 'Long gravel drives need a solid base and a crown that sheds water to prevent ruts and washouts.' },
      { title: 'Clearing larger parcels', text: 'Opening up wooded acreage for building sites, lawns or access.' },
      { title: 'Grading open ground', text: 'Shaping larger areas so water drains where it should.' },
      { title: 'Patios', text: 'Concrete patios on new and existing homes.' },
    ],
    focusServices: ['driveways', 'land-clearing', 'grading', 'excavation', 'patios'],
    nearby: ['medina', 'brecksville', 'richfield'],
  },
];

/** Communities served without a dedicated page (listed on /areas). */
export const alsoServing = [
  { name: 'Cleveland', note: 'Excavation and concrete flatwork for select Cleveland and Cleveland-area projects.' },
  { name: 'Independence', note: 'Foundation excavation, driveways and drainage work across Independence.' },
  { name: 'Avon', note: 'Excavation and site prep on Avon-area new builds and additions.' },
  { name: 'North Olmsted', note: 'Drainage, grading and driveway work for North Olmsted homeowners.' },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
