# URL Migration Plan

Audit of the current site map (https://www.edgewaterexcavating.com/sitemap.xml — 119 URLs) and how each URL is handled by the new site.

**Approach:** keep every existing URL that has an equivalent page, add new pages alongside, and give retired blog posts a redirect page to the closest new content. The new site uses the same no-trailing-slash style (`/services/patios`) because pages are built as `.html` files, which GitHub Pages serves without the extension.

> **GitHub Pages limitation:** it cannot send HTTP 301 redirects. Retired URLs are served as small pages with `<meta http-equiv="refresh">`, a JavaScript redirect, `rel=canonical` to the new URL and `noindex`. Google treats instant meta refreshes much like permanent redirects, but a true 301 is stronger. If search traffic to old blog posts matters, either (a) port those posts before cutover (recommended for any post with meaningful traffic in Google Search Console), or (b) put the site behind a CDN such as Cloudflare and add real 301 rules for the URLs below.

## 1. Preserved URLs (19) — same address, rebuilt page

| URL | Notes |
|---|---|
| `/` |  |
| `/about` |  |
| `/areas` |  |
| `/areas/akron` |  |
| `/areas/bath` |  |
| `/areas/medina` |  |
| `/areas/richfield` |  |
| `/areas/brecksville` |  |
| `/areas/wadsworth` |  |
| `/services/patios` | Patio designer moved to /estimators/patio-designer; this page links to it (old #designer anchor lands on the page). |
| `/services/excavation` |  |
| `/services/grading` |  |
| `/services/concrete-flatwork` |  |
| `/blog` | Now the Resource Center. |
| `/gallery` | Now filterable, with case-study pages at /gallery/<project>. |
| `/reviews` |  |
| `/contact` |  |
| `/privacy` |  |
| `/terms` |  |

## 2. Previously linked but missing URLs — now real pages

The current gallery links to these, but they were not in the sitemap. They now exist:

| URL | Status |
|---|---|
| `/services/driveways` | New full service page |
| `/services/site-preparation` | New full service page |

## 3. New URLs

| URL | Purpose |
|---|---|
| `/services` | Services index |
| `/services/drainage`, `/services/land-clearing`, `/services/retaining-walls` | New service pages |
| `/areas/norton`, `/areas/hinckley` | New service-area pages (listed as “also serving” on current site, with completed projects) |
| `/gallery/<project>` | 24 project case studies |
| `/estimators`, `/estimators/patio-designer`, `/estimators/concrete-driveway`, `/estimators/gravel-driveway`, `/estimators/grading-excavation` | Cost estimators |
| `/contact/thanks` | Form confirmation (noindex) |
| `/projects` | Convenience redirect → `/gallery` |
| `/blog/<article>` | 7 Resource Center articles (2 reuse existing post URLs — see below) |

## 4. Blog posts (100)

**Reused URLs (2)** — same address, new article:

- `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` → “When Does a Yard Need Professional Grading?”
- `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` → “Gravel vs. Concrete Driveways — Which Is Better in Ohio?”

**Redirected (98)** — mapping lives in `src/config/legacy-redirects.mjs` (edit the rules there; pages regenerate on build). To restore a post instead, add a Markdown file with the same slug to `src/content/resources/` — the article automatically replaces the redirect.

| Old URL | Redirects to |
|---|---|
| `/blog/how-much-does-excavation-cost-in-akron-ohio` | `/estimators/grading-excavation` |
| `/blog/how-much-does-an-excavation-contractor-charge-per-hour-in-ohio` | `/estimators/grading-excavation` |
| `/blog/how-much-does-it-cost-to-excavate-a-backyard` | `/estimators/grading-excavation` |
| `/blog/how-much-does-it-cost-to-excavate-for-a-new-house` | `/estimators/grading-excavation` |
| `/blog/how-much-does-dirt-removal-cost-in-akron` | `/estimators/grading-excavation` |
| `/blog/how-much-does-it-cost-to-remove-and-haul-away-soil` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-makes-an-excavation-project-more-expensive` | `/estimators/grading-excavation` |
| `/blog/how-do-excavation-contractors-estimate-a-job` | `/estimators/grading-excavation` |
| `/blog/what-should-be-included-in-an-excavation-quote` | `/estimators/grading-excavation` |
| `/blog/how-do-i-choose-an-excavation-contractor-in-akron` | `/services/excavation` |
| `/blog/what-questions-should-i-ask-an-excavation-contractor` | `/services/excavation` |
| `/blog/do-excavation-contractors-need-to-be-licensed-or-insured-in-ohio` | `/services/excavation` |
| `/blog/should-i-get-multiple-quotes-for-excavation-work` | `/estimators/grading-excavation` |
| `/blog/why-are-excavation-quotes-so-different` | `/estimators/grading-excavation` |
| `/blog/how-far-in-advance-should-i-book-an-excavation-contractor` | `/services/excavation` |
| `/blog/how-much-does-yard-grading-cost-in-akron-ohio` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/why-does-water-pool-in-my-yard-after-it-rains` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/how-do-i-fix-standing-water-in-my-backyard` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/how-do-i-stop-water-from-draining-toward-my-house` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/can-regrading-fix-a-wet-backyard` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/how-should-a-yard-be-graded-away-from-a-house` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/how-much-slope-should-a-yard-have-away-from-a-foundation` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/can-poor-grading-cause-basement-water-problems` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/can-poor-drainage-damage-my-foundation` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/what-is-the-best-way-to-drain-a-wet-yard` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/french-drain-vs-yard-grading-which-do-i-need` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/how-much-does-a-french-drain-cost-in-akron` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/where-should-a-french-drain-be-installed` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/why-does-my-yard-stay-muddy-for-days-after-rain` | `/blog/how-to-fix-poor-yard-drainage` |
| `/blog/how-much-does-foundation-excavation-cost-in-ohio` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-deep-do-you-excavate-for-a-house-foundation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-long-does-it-take-to-excavate-a-house-foundation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-happens-during-foundation-excavation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/can-you-excavate-around-an-existing-foundation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-much-does-it-cost-to-excavate-around-a-basement` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/can-excavation-fix-a-leaking-basement` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/do-you-have-to-excavate-to-waterproof-a-basement` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/interior-vs-exterior-basement-waterproofing-which-is-better` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/can-you-dig-out-a-basement-to-make-it-deeper` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/can-you-add-a-basement-to-an-existing-house` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-happens-if-you-hit-rock-during-foundation-excavation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-type-of-soil-is-best-for-building-a-foundation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-is-soil-compacted-before-building-a-foundation` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/why-is-proper-compaction-important-before-construction` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-much-does-land-clearing-cost-in-akron-ohio` | `/services/land-clearing` |
| `/blog/how-much-does-it-cost-to-clear-an-acre-of-land-in-ohio` | `/services/land-clearing` |
| `/blog/what-is-included-in-land-clearing` | `/services/land-clearing` |
| `/blog/how-long-does-it-take-to-clear-a-residential-lot` | `/services/land-clearing` |
| `/blog/do-i-need-a-permit-to-clear-land-in-akron` | `/services/land-clearing` |
| `/blog/can-an-excavation-contractor-remove-trees-and-stumps` | `/services/land-clearing` |
| `/blog/how-much-does-stump-removal-cost-when-clearing-land` | `/services/land-clearing` |
| `/blog/what-happens-to-trees-and-brush-after-land-clearing` | `/services/land-clearing` |
| `/blog/what-is-site-preparation-for-new-construction` | `/services/site-preparation` |
| `/blog/what-has-to-happen-before-excavation-starts-on-a-new-home` | `/services/site-preparation` |
| `/blog/how-do-you-prepare-a-building-lot-for-construction` | `/services/site-preparation` |
| `/blog/what-is-rough-grading-vs-finish-grading` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/when-should-final-grading-be-done-on-a-new-construction-property` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/how-do-you-prepare-soil-for-a-new-lawn-after-construction` | `/services/site-preparation` |
| `/blog/can-an-excavation-contractor-prepare-a-site-from-clearing-through-final-grade` | `/services/land-clearing` |
| `/blog/how-much-does-a-gravel-driveway-cost-in-akron` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-much-does-it-cost-to-excavate-for-a-new-driveway` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-deep-should-you-excavate-for-a-gravel-driveway` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/what-is-the-best-base-material-for-a-driveway-in-ohio` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-thick-should-a-gravel-driveway-be` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/why-does-my-gravel-driveway-keep-getting-ruts` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-do-you-fix-a-driveway-that-holds-water` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/can-you-regrade-an-existing-driveway` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-do-you-fix-a-sinking-driveway` | `/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio` |
| `/blog/how-much-does-it-cost-to-replace-a-sewer-line-in-akron` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-much-does-it-cost-to-excavate-a-sewer-line` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-do-i-know-if-my-main-sewer-line-needs-to-be-replaced` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-deep-are-sewer-lines-buried-in-ohio` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/can-you-replace-a-sewer-line-without-digging-up-the-entire-yard` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-much-does-water-line-excavation-cost` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-do-i-know-if-my-underground-water-line-is-leaking` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-deep-should-a-water-line-be-buried-in-ohio` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/who-is-responsible-for-the-sewer-line-from-my-house-to-the-street` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-happens-if-an-excavator-hits-an-underground-utility` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/how-much-does-house-demolition-cost-in-akron-ohio` | `/services/excavation` |
| `/blog/how-much-does-garage-demolition-cost-in-akron` | `/services/excavation` |
| `/blog/how-much-does-it-cost-to-demolish-a-shed` | `/services/excavation` |
| `/blog/how-much-does-concrete-removal-cost-in-akron` | `/blog/how-to-prepare-your-property-for-a-concrete-patio` |
| `/blog/can-an-excavation-contractor-remove-an-old-concrete-patio` | `/blog/how-to-prepare-your-property-for-a-concrete-patio` |
| `/blog/how-much-does-it-cost-to-remove-a-concrete-driveway` | `/blog/how-much-does-a-concrete-driveway-cost-in-northeast-ohio` |
| `/blog/what-happens-to-concrete-after-it-is-demolished` | `/blog/how-to-prepare-your-property-for-a-concrete-patio` |
| `/blog/do-i-need-a-permit-to-demolish-a-structure-in-akron` | `/services/excavation` |
| `/blog/how-long-does-residential-demolition-take` | `/services/excavation` |
| `/blog/what-happens-to-the-foundation-after-a-house-is-demolished` | `/services/excavation` |
| `/blog/how-much-does-excavation-for-a-retaining-wall-cost` | `/services/retaining-walls` |
| `/blog/how-do-you-prepare-the-ground-for-a-retaining-wall` | `/services/retaining-walls` |
| `/blog/can-excavation-fix-a-sloped-backyard` | `/services/retaining-walls` |
| `/blog/how-much-does-it-cost-to-level-a-sloped-yard` | `/services/retaining-walls` |
| `/blog/how-much-does-it-cost-to-dig-a-pond-in-ohio` | `/estimators/grading-excavation` |
| `/blog/do-i-need-a-permit-to-dig-a-pond-in-summit-county` | `/services/excavation` |
| `/blog/do-i-need-a-permit-for-excavation-or-grading-in-akron` | `/blog/how-do-i-know-if-my-yard-needs-to-be-regraded` |
| `/blog/what-should-i-do-before-digging-on-my-property-in-ohio` | `/blog/what-to-expect-during-a-residential-excavation-project` |
| `/blog/what-time-of-year-is-best-for-excavation-in-northeast-ohio` | `/services/excavation` |
| `/blog/can-excavation-be-done-during-winter-in-ohio` | `/services/excavation` |

## 5. Cutover checklist

1. Export the top pages report from Google Search Console (last 12 months) for the current site. Port any blog post with meaningful clicks before cutover.
2. Set repository variables `SITE_URL=https://www.edgewaterexcavating.com`, `BASE_PATH=/`, `INDEXABLE=true` and redeploy (see README → Going live).
3. Point DNS to GitHub Pages and add the custom domain.
4. Spot-check old URLs from Search Console against the live site.
5. Submit `https://www.edgewaterexcavating.com/sitemap-index.xml` in Search Console.
6. Watch Search Console → Pages for 404s over the following weeks and add mappings as needed.
