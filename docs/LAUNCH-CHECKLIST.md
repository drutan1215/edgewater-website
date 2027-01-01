# Launch Checklist — items needing Edgewater approval

Everything below was either taken from the current website without independent verification, left out because it couldn't be confirmed, or needs a decision before the site replaces www.edgewaterexcavating.com. Each item names the file to edit.

## 🔴 Must do before launch

| # | Item | Why | Where |
|---|---|---|---|
| 1 | **Connect the estimate form** to a form service or CRM | The form currently tells visitors online submission isn't connected and offers email/phone. It will not pretend to send. | `src/config/site.ts` → `leadForm` (README → Connecting the estimate form) |
| 2 | **Approve or replace sample pricing** for the concrete driveway, gravel driveway and grading/excavation estimators | These use placeholder numbers and show a "Sample pricing" warning. | `src/config/pricing.ts` → set real numbers and `status: 'approved'`, or `showPrices: false` |
| 3 | **Confirm custom-size patio pricing** | The current designer gives no price for custom sizes; the new one interpolates between published sizes. | `pricing.ts` → `patio.customSizePricing` (`'interpolate'` or `'quote'`) |
| 4 | **Google review link** | Profile link is set (`share.google/3SFJngRdMC4Ja5KD3`). The "Leave a review" button stays hidden until the "Ask for reviews" link from Google Business Profile is added. | `site.ts` → `links.googleReview` |
| 5 | **Verify rating & review count** (5.0, 33 reviews) against Google | Copied from the current site's reviews (32 × 5★, 1 × 4★). | `site.ts` → `reviewSummary`; new reviews in `src/config/reviews.ts` |
| 6 | **Confirm "Licensed & insured"** | Claimed on the current site; no license number or insurer given. Bonded is hidden until confirmed. | `site.ts` → `business.credentials` |
| 7 | **Legal review** of Privacy Policy and Terms | Written as reasonable defaults, not legal advice. | `src/pages/privacy.astro`, `src/pages/terms.astro` |
| 8 | **Search Console export** before DNS cutover | To decide which old blog posts to port instead of redirect. | `docs/URL-MIGRATION.md` |

## 🟡 Missing information (sections adapt until provided)

| Item | Current behavior | Where |
|---|---|---|
| **Owner & crew names, roles, bios, photos** | "Meet the owner and crew" shows company-level info and a customer quote; team cards appear automatically once added. Reviews mention "Neven" and "Ethan", but the site does not state roles, so none are assigned. | `site.ts` → `team` |
| **Team / equipment photography** | Only one photo shows a crew member. Portraits and equipment shots would strengthen the About page and hero. | add to `src/assets/photos/` + `src/config/photos.ts` |
| **Founding year / years in business** | Not shown. Current homepage says "15+ years, 500+ projects, A+ rating", with no source, so these are omitted. | — |
| **Commercial work** | Trust bar says "Homeowners & builders". Set `commercial: true` to say "Residential & commercial". | `site.ts` → `business.credentials.commercial` |
| **Social media URLs** | A review mentions an Instagram page; no URL is published. | `site.ts` → `links.social` |
| **Exact map coordinates** | ZIP-centroid coordinates are used in structured data. | `site.ts` → `business.geo` |
| **Hero video** | Supported but not used; no approved footage. | `site.ts` → `heroVideo` |
| **Before/after pairs** | One genuine pair (Medina boulder wall, during → after). More aligned before/after photos would help. | `src/config/projects.ts` → `beforeAfterPairs` |
| **Project details** | Case studies show only what the photos and captions support. Objectives, site conditions, duration and outcome fields appear once filled in. | `projects.ts` |

## 🟡 Data conflicts found in the current site

| Conflict | Resolution used |
|---|---|
| The same covered-deck house is captioned **Akron** ("akron-covered-deck-concrete-patio") and **Richfield** ("richfield-covered-patio-flatwork"). | Grouped as one Akron project. Confirm city. |
| The same stamped patio is captioned **Bath** ("bath-stamped-patio-seat-walls") and **North Olmsted** ("north-olmsted-patio-walkway-hardscape"). | Grouped as one Bath project. Confirm city. |
| The Hetzel stamped patio and the Kristen Cer yard-leveling project have no location. | Shown as "Northeast Ohio". |
| Kristen Cer review dated May 18, 2025 on /reviews but May 17 on the homepage. | Used May 18. |
| Homepage hero image (`hero-residential-deck-retaining-wall.png`) is the same photo as the Medina retaining wall. Some finished-project PNGs look digitally enhanced or upscaled. | Used as Medina project photos. Confirm they are unaltered job photos. |
| The current area pages use `hero-excavator.jpg`, which appears to be stock/AI imagery (not an Edgewater job). | **Not used anywhere** on the new site. |
| The patio designer's "Example" illustration images on the current site. | Not used; the new designer draws its own plan-view preview and labels it a conceptual visualization. |

## 🟡 Services not listed (need confirmation)

Old blog posts discuss **demolition**, **sewer/water line excavation**, **ponds** and **basement waterproofing excavation**, but the current site has no service pages for them. They are not offered on the new site; their old blog URLs redirect to the closest page. Add a service in `src/config/services.ts` if Edgewater offers it.

## 🟢 Before flipping DNS

- [ ] Items 1–8 above
- [ ] Set Actions variables `SITE_URL`, `BASE_PATH=/`, `INDEXABLE=true` (README → Going live)
- [ ] Add custom domain in GitHub Pages settings and DNS records
- [ ] Re-run `npm run test:e2e` and `npm run test:a11y` against the live URL
- [ ] Submit sitemap in Google Search Console
- [ ] Update the Google Business Profile website link if it changes
- [ ] Decide whether to keep the LeadConnector (GoHighLevel) chat widget. The current site loads it; the new site deliberately loads **no** third-party scripts. If it's wanted, add it to `src/layouts/Base.astro` (it will affect performance scores).
