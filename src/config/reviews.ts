/**
 * CUSTOMER REVIEWS — verbatim Google reviews as published on the current site.
 * Do not edit wording. Add new reviews to the top. Reviews with empty text
 * count toward totals but are not displayed.
 *
 * `services` tags let pages show relevant reviews; `city` only when the
 * reviewer or project location is known.
 */
export interface Review {
  name: string;
  date: string; // ISO yyyy-mm-dd
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
  services?: string[];
  city?: string;
  featured?: boolean;
}

export const reviews: Review[] = [
  { name: 'JEP', date: '2026-10-21', stars: 5, services: ['patios'], featured: true, text: 'Working with Neven was great - the finished stamped concrete cam out great and we love the new space we have on the property. Neven was also flexible in sorting out some changes we had from the original design and offered some other ideas we had not considered. Thanks for the great work.' },
  { name: 'Curtis Baldridge', date: '2026-10-21', stars: 5, featured: true, text: 'Neven was very professional throughout the process, was reasonable in pricing and did an amazing job. Very skilled at what he does and we couldn’t be more happy with his work. I would highly recommend him.' },
  { name: 'Chuck Ball', date: '2026-09-21', stars: 4, text: 'Went the extra mile to make sure I was satisfied! Very good job and would recommend them to others.' },
  { name: 'Geoff Moniz', date: '2026-08-01', stars: 5, text: 'This crew produces clean work' },
  { name: 'Andrew Matejin', date: '2026-07-13', stars: 5, text: 'Great company to work with! They were professional, on time, and did quality work. I would definitely recommend Edgewater Excavating.' },
  { name: 'RideBmx AllDay', date: '2026-07-09', stars: 5, text: 'I’ve worked with Neven from edgewater multiple times.  Always delivered as promised  and takes pride in his work. I’d highly recommend!' },
  { name: 'Tiffany Folk', date: '2026-07-09', stars: 5, services: ['concrete-flatwork', 'excavation'], featured: true, text: 'I hired Edgewater for a couple of concrete & excavating projects, and I couldn’t be happier with the results. Neven and his crew were professional, reliable, and easy to work with from start to finish. They showed up when they said they would, and the final result for each project exceeded my expectations.\nI highly recommend Edgewater to anyone looking for quality concrete, excavation, or contracting services. I would gladly hire them again for future projects.' },
  { name: 'Gordon Budimlic', date: '2026-07-08', stars: 5, services: ['patios', 'concrete-flatwork'], text: 'The crew at Edgewater Excavating did an amazing job on my new concrete patio and walkway!👌' },
  { name: 'Adrian Craciun', date: '2026-07-08', stars: 5, text: 'Neven is reliable, professional, and committed to doing quality work. If you\'re looking for someone you can trust, he\'s a great choice.' },
  { name: 'Ethan', date: '2026-07-08', stars: 5, text: '' },
  { name: 'Jerry Emich', date: '2026-07-08', stars: 5, services: ['patios', 'concrete-flatwork'], text: 'Neven and his crew are very professional and do amazing work. If you need a patio or any type of concrete work this is the company to call!' },
  { name: 'Kalen Zakich', date: '2026-07-07', stars: 5, services: ['concrete-flatwork', 'excavation', 'retaining-walls'], text: 'Edgewater has built a great reputation for quality work and professionalism. Neven is awesome to work with. They take pride in their craftsmanship, whether it’s concrete, hardscaping, or excavation. They clearly value reliability, attention to detail, and customer satisfaction. If you’re looking for a contractor with a strong reputation and quality results, they are an excellent choice. Check out their instagram page with their work history and they have phenomenal content.' },
  { name: 'K N', date: '2026-07-07', stars: 5, text: 'Wonderful people and wonderful work done!' },
  { name: 'Carissa Budimlic', date: '2026-07-07', stars: 5, text: '' },
  { name: 'Simon Budimlic', date: '2026-07-07', stars: 5, services: ['concrete-flatwork'], text: 'We are extremely satisfied with the workmanship and team of Edgewater Company. Neven and Ethan poured and finished a front porch and trash pad for us in a very timely manner and for a good deal.' },
  { name: 'Zakich Gordon', date: '2026-07-07', stars: 5, featured: true, text: 'There are contractors that you use once and never again, and then there are a rare few that you use and you save the contact and you forward it to your friends. Neven is the latter.  This company checks all the boxes from communication to expertise to promptness.  I would highly recommend Edgewater.' },
  { name: 'True North Treasures', date: '2026-07-07', stars: 5, text: '' },
  { name: 'I-DIG INC.', date: '2026-07-07', stars: 5, services: ['excavation', 'site-preparation'], text: 'We\'re always happy when Neven is on site! He\'s always happy, personable, honest, and does quality work which we appreciate. Would highly recommend him to any friends and family, as I have and they\'ve always thanked me for recommending him.' },
  { name: 'Shane', date: '2026-07-07', stars: 5, services: ['excavation', 'site-preparation', 'grading'], featured: true, text: 'Neven has always been a reliable contact for excavation, and has time and time again impressed me with how he operates and leaves the site tidy at the end of the day. He takes pride in his work, and that\'s hard to find nowadays... I will definitely be calling him again!' },
  { name: 'Will Soehner', date: '2026-07-07', stars: 5, text: 'Guy works hard, fast , and does great work. Will hire him back 1000%' },
  { name: 'isaiah prediy', date: '2026-07-07', stars: 5, text: 'Edgewater does phenomenal work! Has years of experience working with the best out there.  Ive recommend Edgewater to all of my own Clientele, Family, and friends.' },
  { name: 'Robert Hetzel', date: '2026-06-22', stars: 5, services: ['patios', 'retaining-walls'], featured: true, text: 'Neven did great work on our patio. He quoted a fair price and stands behind his work. Highly recommend this company.' },
  { name: 'Branislav Martinov', date: '2026-01-01', stars: 5, text: 'Great experience with Neven\'s company. They were professional and completed the job efficiently every time. Highly recommend!' },
  { name: 'Raymond R', date: '2025-10-16', stars: 5, text: 'Neven did great work and was attentive to the project. He was dependable and pleasant. I highly recommend his company.' },
  { name: 'Kristen Cer', date: '2025-05-18', stars: 5, services: ['grading', 'site-preparation'], featured: true, text: 'We took out our 27ft pool and 2 massive tree stumps which left large holes and uneven ground. Neven came out and leveled out both the back and side yard in a span of just a couple hours! He was quick, extremely fair and leveled it all out better than we could have expected! We can not recommend him enough!! Great kid with an excellent set of skills!' },
  { name: 'Tim Maurer', date: '2024-08-28', stars: 5, featured: true, text: 'Neven did a great job. Responded quickly to our request gave a quick estimate and that was the final price with no changes. The product is excellent as well as the workmanship. It was a pleasure working with Neven and in these times to find contractor that does what they say they will do and then show up and do it is awesome. Strongly recommended to anyone that needs any type of services Neven and his company offers!!!!' },
  { name: 'Eli Matejin', date: '2024-07-08', stars: 5, text: 'Quality workmanship! Great stuff!' },
  { name: 'Lisa Akey', date: '2024-06-20', stars: 5, text: 'Neven did an excellent job! Beautiful workmanship and reasonably priced. I’m so happy with the results. I highly recommend.' },
  { name: 'Catherene Cassinger', date: '2024-06-15', stars: 5, services: ['grading', 'driveways'], text: 'Timely and a fair price. Not only did Neven do the job that he quoted he also went out of his way to grade our driveway.' },
  { name: 'Kathy Jernigan', date: '2024-03-19', stars: 5, text: 'Timely and professional. Beautiful job!' },
  { name: 'Renea Pierro', date: '2024-02-23', stars: 5, text: 'Very professional and timely!' },
  { name: 'Calista Folk', date: '2023-07-26', stars: 5, text: '' },
  { name: 'Jeff Shawhan', date: '2023-07-03', stars: 5, text: '' },
];

export const displayableReviews = reviews.filter((r) => r.text.trim().length > 0);

export function reviewsForService(slug: string, limit = 3) {
  const tagged = displayableReviews.filter((r) => r.services?.includes(slug));
  return tagged.slice(0, limit);
}

export function getReview(name: string) {
  return reviews.find((r) => r.name === name);
}

export function formatReviewDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
