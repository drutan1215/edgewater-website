# Edgewater Company — Website

Static website for **Edgewater Company LLC**, an excavation, concrete, grading and site development contractor in Akron, Ohio. Built with [Astro](https://astro.build) and deployed to GitHub Pages. No backend, no tracking scripts, no API keys.

- **Preview:** https://drutan1215.github.io/edgewater-website
- **Before launch:** read [`docs/LAUNCH-CHECKLIST.md`](docs/LAUNCH-CHECKLIST.md)
- **SEO migration:** [`docs/URL-MIGRATION.md`](docs/URL-MIGRATION.md)

---

## Quick start

Requires Node.js 22.18+ (24 recommended).

```bash
npm install
npm run dev        # http://localhost:4321/edgewater-website
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally
npm test           # estimator math unit tests
```

## Where to edit things

All business content lives in **`src/config/`**. Pages read from these files, so you rarely need to touch page templates.

| What | File |
|---|---|
| Phone, email, address, hours, credentials, rating, links, nav, form settings, team | `src/config/site.ts` |
| Services (page copy, FAQs, process, benefits, related services) | `src/config/services.ts` |
| Service areas & local content | `src/config/areas.ts` |
| Projects / case studies, before-and-after pairs | `src/config/projects.ts` |
| Customer reviews (verbatim) | `src/config/reviews.ts` |
| **Estimator pricing** | `src/config/pricing.ts` |
| Homepage & contact FAQs | `src/config/faqs.ts` |
| Photo library & alt text | `src/config/photos.ts` + `src/assets/photos/` |
| Old blog URL redirects | `src/config/legacy-redirects.mjs` |
| Resource Center articles | `src/content/resources/*.md` |

### Common tasks

**Add a project**
1. Add photos as `.jpg` to `src/assets/photos/` (any size; `node scripts/import-photos.mjs <folder>` resizes a folder of photos for you).
2. Register each photo with descriptive alt text in `src/config/photos.ts`.
3. Add an entry to `projects` in `src/config/projects.ts`. Use a `city` that matches an area name to show it on that area page. Set `featured: true` to show it on the homepage.

**Add a review:** add it to the top of `reviews` in `src/config/reviews.ts`, and update `reviewSummary` in `site.ts`.

**Add an article:** create `src/content/resources/my-article-slug.md` (copy the frontmatter from an existing article). It appears at `/blog/my-article-slug`. Link to other pages with root paths like `/services/grading`; the base path is added automatically.

**Add a service area:** add an entry to `areas` in `src/config/areas.ts` with genuinely local content.

**Add a service:** add an entry to `services` in `src/config/services.ts` and choose a `card` and `hero` photo.

**Change pricing:** edit `src/config/pricing.ts`. Each estimator has:
- `status`: `'published'`, `'approved'` or `'placeholder'` (placeholder shows a visible "Sample pricing" warning)
- `showPrices`: `false` hides dollar amounts and shows only "Request a quote"

Run `npm test` after changing pricing logic.

## Connecting the estimate form

The site is static, so form submissions go to an external service. Until one is configured, the form **does not pretend to submit**: it tells the visitor online submission isn't connected and offers a pre-filled email or phone call.

Edit `leadForm` in `src/config/site.ts`:

**Option A: Formspree (simplest)**
1. Create a form at formspree.io and verify `edgewatercompanyllc@gmail.com`.
2. Set `provider: 'formspree'` and `endpoint: 'https://formspree.io/f/XXXXXXX'`.
3. File uploads need a paid Formspree plan. On the free plan, set `allowUploads: false`.

**Option B: Web3Forms**
1. Get an access key at web3forms.com (the key is designed to be public).
2. Set `provider: 'web3forms'`, `endpoint: 'https://api.web3forms.com/submit'`, `accessKey: '…'`.
3. Attachments require Web3Forms Pro. Otherwise set `allowUploads: false`.

**Option C: CRM webhook (e.g. GoHighLevel / LeadConnector, which the current site already uses for chat)**
1. Create an inbound webhook trigger in a workflow and copy its URL.
2. Set `provider: 'webhook'` and `endpoint` to that URL. The form POSTs `multipart/form-data`. Confirm your CRM accepts browser (CORS) requests; if not, use Formspree's or Zapier's forwarding.

Submitted fields: `service`, `location`, `dimensions`, `timeline`, `budget`, `description`, `attachment` (photos), `name`, `phone`, `email`, `contact_method`, `estimate_summary` (the full estimator configuration as text, when attached), `source_page`, `_subject` and a `_gotcha` spam honeypot.

After configuring, submit a test request and confirm it arrives. The visitor is sent to `/contact/thanks` only after the service returns success; any failure shows an error with phone and email.

## Deployment (GitHub Pages)

Pushing to `main` runs `.github/workflows/deploy.yml`, which runs the unit tests, builds and deploys. One-time setup: **Settings → Pages → Source: GitHub Actions**.

### Going live on www.edgewaterexcavating.com

1. **Settings → Secrets and variables → Actions → Variables**, add:
   - `SITE_URL` = `https://www.edgewaterexcavating.com`
   - `BASE_PATH` = `/`
   - `INDEXABLE` = `true` (removes the preview `noindex` and opens `robots.txt`)
2. **Settings → Pages → Custom domain**: `www.edgewaterexcavating.com`, then enable *Enforce HTTPS*.
3. At the DNS host: `CNAME www → drutan1215.github.io`, and apex `A` records to GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), or redirect the apex to `www`.
4. Re-run the workflow (Actions → Deploy → Run workflow).
5. Follow the cutover steps in `docs/URL-MIGRATION.md`.

Until step 1 is done, every page carries `noindex` so the preview never competes with the current site in Google.

## Quality checks

```bash
npm run build && npm run preview                       # terminal 1
npx playwright install chromium                         # once
node tests/e2e.mjs  http://localhost:4321/edgewater-website   # user flows
node tests/a11y.mjs http://localhost:4321/edgewater-website   # WCAG 2.1 AA (axe)
node scripts/qa.mjs http://localhost:4321/edgewater-website out / /gallery   # overflow, broken images, screenshots
```

## Project structure

```
src/
  config/        business data, pricing, services, areas, projects, reviews
  content/       Resource Center articles (Markdown)
  components/    Header, Footer, PageHero, ServiceGrid, BeforeAfter, QuoteForm, EstimateSummary …
  layouts/       Base (SEO + structured data), Estimator, Legal, Redirect
  lib/           estimator math, patio plan drawing, schema.org builders, URL helper
  pages/         routes (one file per URL pattern)
  scripts/       browser scripts (reveal animation, estimator UI)
  styles/        global design system
public/          favicons, OG image, .nojekyll
tests/           unit (estimators), e2e, accessibility
scripts/         photo import, QA screenshots, contour texture generator
```

## Design notes

- **Palette:** brand navy `#0f1b2d` / `#1a2941` and steel `#c6cedb` from the existing brand, a warm off-white paper and a utility-marking orange (`#b3411a`) reserved for calls to action. All text meets WCAG AA contrast.
- **Type:** Archivo (variable width; expanded for headlines) and IBM Plex Mono for spec-sheet labels, both self-hosted.
- **Motifs:** plan-view drawings with dimension lines, survey grid and topographic contour textures, numbered spec tables. These nod to site plans without decorative icons.
- **Photography:** only real Edgewater job photos. The stock/AI image on the current site's area pages is intentionally not used.
- **Motion:** subtle fade-up reveals and a slow hero drift, all disabled under `prefers-reduced-motion`.
