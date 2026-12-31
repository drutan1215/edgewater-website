/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS INFORMATION — single source of truth
 * ─────────────────────────────────────────────────────────────
 * Everything here appears across the site (header, footer, contact page,
 * structured data). Edit values here; never hard-code them in pages.
 *
 * Items marked `TODO(confirm)` were taken from the current website but
 * have not been independently verified. See docs/LAUNCH-CHECKLIST.md.
 */

export const business = {
  legalName: 'Edgewater Company LLC',
  name: 'Edgewater Company',
  shortName: 'Edgewater',
  tagline: 'Built Right. From the Ground Up.',
  description:
    'Family-owned excavation, concrete, grading and site development contractor based in Akron, serving homeowners and builders across Northeast Ohio.',
  phone: {
    display: '330-331-6910',
    href: 'tel:+13303316910',
    e164: '+13303316910',
  },
  email: 'edgewatercompanyllc@gmail.com',
  address: {
    street: '1061 Nina Lane',
    city: 'Akron',
    region: 'OH',
    postalCode: '44333',
    country: 'US',
  },
  // Approximate centroid of the 44333 ZIP, used only for structured data.
  // TODO(confirm): replace with the exact coordinates from the Google Business Profile.
  geo: { lat: 41.1395, lng: -81.6301 },
  hours: {
    display: 'Mon–Sat · 7am–6pm',
    // schema.org format
    spec: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '07:00', closes: '18:00' }],
  },
  responseTime: 'Replies within 1 business day',
  // Shown in the trust bar. Set to false to hide a claim that can't be verified.
  credentials: {
    familyOwned: true, // stated on current About page
    licensedInsured: true, // TODO(confirm): current site says "Licensed · Bonded · Insured" — confirm coverage + add certificate on request
    bonded: false, // TODO(confirm): current footer says bonded; hidden until confirmed
    residential: true,
    commercial: false, // TODO(confirm): current site only shows residential work & builder subcontracting
  },
  // Owner-on-site promise from the current About page.
  ownerOnSite: true,
} as const;

/**
 * Google rating summary. These numbers match the reviews on the current
 * website (33 reviews, 32 five-star + 1 four-star = 4.97 → "5.0").
 * TODO(confirm): verify against the live Google Business Profile before launch
 * and update whenever the count changes.
 */
export const reviewSummary = {
  rating: 5.0,
  count: 33,
  source: 'Google',
  verified: true,
};

export const links = {
  // TODO(confirm): replace with the exact Google Business Profile URL (Share → Copy link).
  // Until then this opens a Google Maps search for the business.
  googleProfile: 'https://www.google.com/maps/search/?api=1&query=Edgewater+Company+LLC+1061+Nina+Lane+Akron+OH',
  googleReview: '', // TODO(confirm): the "Ask for reviews" short link from Google Business Profile
  social: {
    // A customer review mentions an Instagram page, but no URL is published. Add when available.
    instagram: '',
    facebook: '',
  },
};

/**
 * Lead form delivery. The site is static, so submissions go to an external
 * form service. See README → "Connecting the estimate form".
 *
 *  provider: 'formspree'  endpoint = https://formspree.io/f/xxxxxxx
 *            'web3forms'  endpoint = https://api.web3forms.com/submit, accessKey = public key
 *            'webhook'    endpoint = any HTTPS URL that accepts multipart/form-data
 *                         (e.g. a GoHighLevel / LeadConnector inbound webhook)
 *
 * While `endpoint` is empty the form does NOT pretend to submit: it tells the
 * visitor online submission isn't connected and offers phone/email instead.
 */
export const leadForm = {
  provider: 'formspree' as 'formspree' | 'web3forms' | 'webhook',
  endpoint: '', // TODO(launch): paste your form endpoint here
  accessKey: '', // only for web3forms (this key is designed to be public)
  allowUploads: true, // set false if your form plan doesn't accept file attachments
  maxUploadMB: 10,
  maxFiles: 5,
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/gallery' },
  { label: 'Cost Estimators', href: '/estimators' },
  { label: 'Service Areas', href: '/areas' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav = [
  { label: 'Resource Center', href: '/blog' },
  { label: 'Patio Designer', href: '/estimators/patio-designer' },
  { label: 'Request an Estimate', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
];

/** Optional hero background video. Leave `src` empty to use the photo only. */
export const heroVideo = {
  src: '', // e.g. '/media/hero.mp4' placed in /public/media — keep under ~4 MB, 1080p, muted
  webm: '',
};

/**
 * TEAM — "Meet the owner and crew". Leave empty until names, roles, bios and
 * photos are confirmed by Edgewater; the section then shows company-level
 * information only. Example:
 *   { name: 'First Last', role: 'Owner', bio: '…', photo: 'photo-id-from-photos.ts' }
 */
export const team: { name: string; role: string; bio: string; photo?: string }[] = [];
