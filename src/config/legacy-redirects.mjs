/**
 * LEGACY BLOG URL MIGRATION
 * The current site has 100 posts under /blog/<slug>. Two slugs are reused by
 * new Resource Center articles (same URL, new content). The remaining posts get
 * a lightweight redirect page (meta refresh + canonical + JS redirect) to the
 * most relevant new page so existing links and bookmarks keep working.
 *
 * GitHub Pages cannot send real 301s. See docs/URL-MIGRATION.md — porting the
 * best-performing old posts as articles is recommended before DNS cutover.
 *
 * Plain .mjs so astro.config.mjs can import it (sitemap filter).
 */

export const legacySlugs = [
  'how-much-does-excavation-cost-in-akron-ohio', 'how-much-does-an-excavation-contractor-charge-per-hour-in-ohio',
  'how-much-does-it-cost-to-excavate-a-backyard', 'how-much-does-it-cost-to-excavate-for-a-new-house',
  'how-much-does-dirt-removal-cost-in-akron', 'how-much-does-it-cost-to-remove-and-haul-away-soil',
  'what-makes-an-excavation-project-more-expensive', 'how-do-excavation-contractors-estimate-a-job',
  'what-should-be-included-in-an-excavation-quote', 'how-do-i-choose-an-excavation-contractor-in-akron',
  'what-questions-should-i-ask-an-excavation-contractor', 'do-excavation-contractors-need-to-be-licensed-or-insured-in-ohio',
  'should-i-get-multiple-quotes-for-excavation-work', 'why-are-excavation-quotes-so-different',
  'how-far-in-advance-should-i-book-an-excavation-contractor', 'how-much-does-yard-grading-cost-in-akron-ohio',
  'why-does-water-pool-in-my-yard-after-it-rains', 'how-do-i-fix-standing-water-in-my-backyard',
  'how-do-i-stop-water-from-draining-toward-my-house', 'can-regrading-fix-a-wet-backyard',
  'how-should-a-yard-be-graded-away-from-a-house', 'how-much-slope-should-a-yard-have-away-from-a-foundation',
  'can-poor-grading-cause-basement-water-problems', 'can-poor-drainage-damage-my-foundation',
  'what-is-the-best-way-to-drain-a-wet-yard', 'french-drain-vs-yard-grading-which-do-i-need',
  'how-much-does-a-french-drain-cost-in-akron', 'where-should-a-french-drain-be-installed',
  'why-does-my-yard-stay-muddy-for-days-after-rain', 'how-much-does-foundation-excavation-cost-in-ohio',
  'how-deep-do-you-excavate-for-a-house-foundation', 'how-long-does-it-take-to-excavate-a-house-foundation',
  'what-happens-during-foundation-excavation', 'can-you-excavate-around-an-existing-foundation',
  'how-much-does-it-cost-to-excavate-around-a-basement', 'can-excavation-fix-a-leaking-basement',
  'do-you-have-to-excavate-to-waterproof-a-basement', 'interior-vs-exterior-basement-waterproofing-which-is-better',
  'can-you-dig-out-a-basement-to-make-it-deeper', 'can-you-add-a-basement-to-an-existing-house',
  'what-happens-if-you-hit-rock-during-foundation-excavation', 'what-type-of-soil-is-best-for-building-a-foundation',
  'how-is-soil-compacted-before-building-a-foundation', 'why-is-proper-compaction-important-before-construction',
  'how-much-does-land-clearing-cost-in-akron-ohio', 'how-much-does-it-cost-to-clear-an-acre-of-land-in-ohio',
  'what-is-included-in-land-clearing', 'how-long-does-it-take-to-clear-a-residential-lot',
  'do-i-need-a-permit-to-clear-land-in-akron', 'can-an-excavation-contractor-remove-trees-and-stumps',
  'how-much-does-stump-removal-cost-when-clearing-land', 'what-happens-to-trees-and-brush-after-land-clearing',
  'what-is-site-preparation-for-new-construction', 'what-has-to-happen-before-excavation-starts-on-a-new-home',
  'how-do-you-prepare-a-building-lot-for-construction', 'what-is-rough-grading-vs-finish-grading',
  'when-should-final-grading-be-done-on-a-new-construction-property', 'how-do-you-prepare-soil-for-a-new-lawn-after-construction',
  'can-an-excavation-contractor-prepare-a-site-from-clearing-through-final-grade', 'how-much-does-a-gravel-driveway-cost-in-akron',
  'how-much-does-it-cost-to-excavate-for-a-new-driveway', 'how-deep-should-you-excavate-for-a-gravel-driveway',
  'what-is-the-best-base-material-for-a-driveway-in-ohio', 'how-thick-should-a-gravel-driveway-be',
  'why-does-my-gravel-driveway-keep-getting-ruts', 'how-do-you-fix-a-driveway-that-holds-water',
  'can-you-regrade-an-existing-driveway', 'how-do-you-fix-a-sinking-driveway',
  'how-much-does-it-cost-to-replace-a-sewer-line-in-akron', 'how-much-does-it-cost-to-excavate-a-sewer-line',
  'how-do-i-know-if-my-main-sewer-line-needs-to-be-replaced', 'how-deep-are-sewer-lines-buried-in-ohio',
  'can-you-replace-a-sewer-line-without-digging-up-the-entire-yard', 'how-much-does-water-line-excavation-cost',
  'how-do-i-know-if-my-underground-water-line-is-leaking', 'how-deep-should-a-water-line-be-buried-in-ohio',
  'who-is-responsible-for-the-sewer-line-from-my-house-to-the-street', 'what-happens-if-an-excavator-hits-an-underground-utility',
  'how-much-does-house-demolition-cost-in-akron-ohio', 'how-much-does-garage-demolition-cost-in-akron',
  'how-much-does-it-cost-to-demolish-a-shed', 'how-much-does-concrete-removal-cost-in-akron',
  'can-an-excavation-contractor-remove-an-old-concrete-patio', 'how-much-does-it-cost-to-remove-a-concrete-driveway',
  'what-happens-to-concrete-after-it-is-demolished', 'do-i-need-a-permit-to-demolish-a-structure-in-akron',
  'how-long-does-residential-demolition-take', 'what-happens-to-the-foundation-after-a-house-is-demolished',
  'how-much-does-excavation-for-a-retaining-wall-cost', 'how-do-you-prepare-the-ground-for-a-retaining-wall',
  'can-excavation-fix-a-sloped-backyard', 'how-much-does-it-cost-to-level-a-sloped-yard',
  'how-much-does-it-cost-to-dig-a-pond-in-ohio', 'do-i-need-a-permit-to-dig-a-pond-in-summit-county',
  'do-i-need-a-permit-for-excavation-or-grading-in-akron', 'what-should-i-do-before-digging-on-my-property-in-ohio',
  'what-time-of-year-is-best-for-excavation-in-northeast-ohio', 'can-excavation-be-done-during-winter-in-ohio',
];

/** Ordered rules: first match wins. */
const rules = [
  [/retaining-wall|sloped/, '/services/retaining-walls'],
  [/gravel|driveway-that-holds|regrade-an-existing-driveway|sinking-driveway|base-material-for-a-driveway|excavate-for-a-new-driveway/, '/blog/gravel-vs-concrete-driveway-which-is-better-in-ohio'],
  [/concrete-driveway|remove-a-concrete-driveway/, '/blog/how-much-does-a-concrete-driveway-cost-in-northeast-ohio'],
  [/concrete-patio|concrete-removal|concrete-after/, '/blog/how-to-prepare-your-property-for-a-concrete-patio'],
  [/french-drain|standing-water|water-pool|muddy|wet-yard|wet-backyard|draining-toward|poor-drainage/, '/blog/how-to-fix-poor-yard-drainage'],
  [/grading|graded|slope|level-a/, '/blog/how-do-i-know-if-my-yard-needs-to-be-regraded'],
  [/clear|stump|trees-and-brush/, '/services/land-clearing'],
  [/site-preparation|building-lot|rough-grading|final-grading|new-lawn|clearing-through|before-excavation-starts/, '/services/site-preparation'],
  [/demoli|demolish/, '/services/excavation'],
  [/foundation|basement|compact|soil|rock/, '/blog/what-to-expect-during-a-residential-excavation-project'],
  [/sewer|water-line|utility|before-digging/, '/blog/what-to-expect-during-a-residential-excavation-project'],
  [/cost|charge|quote|estimate|expensive/, '/estimators/grading-excavation'],
  [/.*/, '/services/excavation'],
];

export const legacyRedirects = legacySlugs.map((slug) => ({
  slug,
  to: rules.find(([re]) => re.test(slug))[1],
}));
