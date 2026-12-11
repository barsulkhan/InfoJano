# InfoJano — Number-to-Words and Percentage Satellite Page Comparison

**Date:** 29 November 2026  
**Original research branch:** `docs/tool-family-consolidation-plan-2026-11-29`  
**Reconciled documentation branch:** `docs/reconcile-tool-family-docs-2026-12-11`  
**Scope:** Static source comparison of the 33 pages already set to `noindex,follow`, their two primary hub pages, and adjacent specialist tools. No browser execution or live Google/AdSense test was performed.

## Executive conclusion

- The two hub pages already cover most of the same calculation tasks as their satellite pages.
- Most Number-to-Words pages are variations of the same English conversion engine, while the main hub already exposes number system, currency, cheque, decimal, bulk, ordinal, Roman numeral, letter case, copy, speech, TXT/CSV and print controls.
- Most Percentage satellite pages use the same generic JavaScript calculation engine with a fixed mode selected per page. The Percentage hub already exposes matching modes for nearly all of them.
- There are meaningful exceptions: reverse Words-to-Number, percentage-to-fraction output, Portuguese copy/UI, and Bengali/Hindi language presentation. These should be preserved rather than discarded.
- Recommendation: keep the current noindex status for the 33 pages while keeping all direct URLs and tool functions available. Do not delete or visitor-hide them. Add missing unique functionality to a hub only after a separate file-specific approval and browser regression test.

## A. Number-to-Words family — 15 pages

### Primary hub capabilities verified in source

`number-to-words.html` includes:
- Indian and International number systems
- Plain number words, currency amount and cheque “Only” modes
- INR and USD currency options
- Ordinal and Roman numeral modes
- Sentence, Title, UPPERCASE and lowercase output
- Bulk multi-line conversion
- Copy, speech, TXT download, CSV download and print actions
- A locale layer in `number-to-words-locales.js` that supports Bengali and Hindi UI/output via `?lang=bn` and `?lang=hi`

### Page-by-page comparison

| Satellite URL | Source behavior / task | Hub overlap | Recommendation |
|---|---|---|---|
| `number-to-words-indian.html` | Same number-to-words engine with Indian/International selector | Indian system already selectable | Keep URL noindex/direct-access; no separate engine needed |
| `number-to-words-international.html` | Same engine with International grouping | International system already selectable | Keep URL noindex/direct-access |
| `rupees-in-words.html` | Currency wording, INR/paise | Hub has currency mode and INR | Keep visitor access; no separate index page needed |
| `dollars-in-words.html` | Currency wording, USD/cents | Hub has currency mode and USD | Keep visitor access |
| `cheque-amount-in-words.html` | Currency/cheque wording with “Only” | Hub has cheque mode and currency selection | Keep visitor access |
| `decimal-number-to-words.html` | Decimal number and currency wording | Hub's number/currency converter handles decimals | Keep visitor access |
| `bulk-number-to-words.html` | Multi-line number conversion | Hub has bulk textarea and bulk conversion action | Keep visitor access |
| `words-to-number-converter.html` | Parses supported English words back into digits | No corresponding reverse-input control found in hub markup; locale layer references a reverse field that is absent from hub markup | **Distinct function. Preserve.** Consider integrating later only after implementation review |
| `hindi-number-to-words.html` | Hindi informational/entry page; its main CTA links to `number-to-words.html?lang=hi&focus=words` | Main hub locale layer includes Hindi output/UI | Keep language landing page directly accessible; no separate converter engine found in this page |
| `bengali-number-to-words.html` | Standalone Bengali converter with input, convert, clear and copy controls | Main hub locale layer also implements Bengali output/UI | **Language-specific duplicate candidate. Preserve Bengali function/content**; compare edge cases before deciding whether one interface can serve both URLs |
| `ordinal-number-converter.html` | Ordinal words | Hub has ordinal mode | Keep visitor access |
| `million-billion-converter.html` | International large-number grouping | Hub has International system (million/billion) | Keep visitor access |
| `lakh-crore-converter.html` | Indian large-number grouping | Hub has Indian system (lakh/crore) | Keep visitor access |
| `number-to-words-uppercase.html` | Case formatting | Hub has letter-case selector | Keep visitor access |
| `number-to-words-for-cheque.html` | Cheque amount wording | Hub has cheque mode | Keep visitor access |

**Number-to-Words finding:** 12 pages are strongly covered by existing hub controls; 2 language-specific pages need careful preservation/locale comparison; Words-to-Number is a distinct reverse-conversion task. The Bengali locale layer in the main hub is present in source, but no browser parity test has been run.

## B. Percentage family — 18 pages

### Primary hub modes verified in source

`percentage.html` exposes these mode values:
`percentOf`, `whatPercent`, `reverse`, `increase`, `decrease`, `change`, `difference`, `adjust`, `original`, `discount`, `profit`, `tax`, `removeTax`, `tip`, `marks`, `target`, `percentOfPercent`, `repeated`, `multi`, and `decimal`.

It also has precision selection, optional live calculation, reset, copy/share and history controls.

The satellite pages that expose `runCalc()` use substantially the same switch-based JavaScript calculation engine; each page fixes a different mode string. This is source evidence of overlapping calculation logic, not proof of equivalent browser behavior for every edge case.

### Page-by-page comparison

| Satellite URL | Fixed mode / task | Matching hub mode | Recommendation |
|---|---|---|---|
| `percent-of-number-calculator.html` | `percentOf` — X% of Y | Yes | Keep URL noindex/direct-access |
| `what-percent-calculator.html` | `whatPercent` — X is what % of Y | Yes | Keep URL noindex/direct-access |
| `reverse-percentage-calculator.html` | `reverse` — original value from percentage | Yes | Keep URL noindex/direct-access |
| `percentage-increase-calculator.html` | `increase` | Yes | Keep URL noindex/direct-access |
| `percentage-decrease-calculator.html` | `decrease` | Yes | Keep URL noindex/direct-access |
| `percentage-difference-calculator.html` | `difference` | Yes | Keep URL noindex/direct-access |
| `increase-decrease-by-percentage-calculator.html` | `adjust` | Yes | Keep URL noindex/direct-access |
| `original-price-before-discount-calculator.html` | `original` | Yes | Keep URL noindex/direct-access |
| `profit-loss-percentage-calculator.html` | `profit` | Yes | Keep URL noindex/direct-access |
| `exam-marks-percentage-calculator.html` | `marks` | Yes | Keep URL noindex/direct-access |
| `target-marks-calculator.html` | `target` | Yes | Keep URL noindex/direct-access |
| `percentage-of-percentage-calculator.html` | `percentOfPercent` | Yes | Keep URL noindex/direct-access |
| `repeated-percentage-change-calculator.html` | `repeated` | Yes | Keep URL noindex/direct-access |
| `successive-percentage-change-calculator.html` | `multi` | Yes | Keep URL noindex/direct-access |
| `percentage-to-decimal-converter.html` | `decimal` | Yes | Keep URL noindex/direct-access |
| `percentage-to-fraction-converter.html` | `fraction` | No matching fraction mode in hub options | **Distinct output. Preserve.** Candidate for a separately approved fraction mode in hub |
| `remove-gst-from-total-calculator.html` | `removeTax` — reverse tax/GST | Yes | Keep visitor access |
| `percentage-pt-br.html` | Portuguese-language percentage calculator and copy | English hub has no equivalent Portuguese UI in inspected source | **Language-specific. Preserve.** Keep noindex/direct-access unless Portuguese localization is added to hub and parity is verified |

### Adjacent percentage tools not in the 18-page noindex list

- `percentage-change.html` is a separate, indexable specialist tool with change/reverse/difference modes, calculation history and batch percentage calculations. Preserve it; it is not just another thin satellite.
- `discount.html` has a dedicated discount calculator plus smart shopping comparison (two offers, coupon and tax inputs). The Percentage hub's discount mode is not a demonstrated replacement for the smart comparison workflow. Preserve it.
- `gst-calculator.html` has dedicated inclusive/exclusive GST modes and rate selection. Preserve the specialist page.
- The noindex reverse-GST satellite overlaps the hub's `removeTax` mode, but its direct URL remains useful and should not be deleted.

## C. Recommended action

1. Keep all existing 33 pages at `noindex,follow`; do not delete, redirect, or hide them from visitors.
2. Keep `number-to-words.html` and `percentage.html` as the main indexable family hubs.
3. Preserve unique functions: reverse Words-to-Number, Bengali/Hindi language support, Portuguese copy/UI, and percentage-to-fraction output.
4. For percentage, the clearest possible later integration is a dedicated fraction output mode in `percentage.html`; this would require modifying the hub and validating simplified fractions, decimal percentages, negative values and rounding.
5. For Number-to-Words, no new feature is urgently needed in the hub for the 12 overlapping English variants. First verify locale parity and decide whether to add a true reverse Words-to-Number panel before changing any related satellite links.
6. Keep `percentage-change.html`, `discount.html` and `gst-calculator.html` as separate specialist tools.

## D. Verification limits and safety

- Source inspection only; no browser interaction, keyboard/accessibility test, numeric regression suite, or live URL check was performed.
- No claim is made that the changes above will guarantee AdSense approval or resolve Google's Low value content decision.
- No website HTML, CSS, JavaScript, sitemap, canonical, navigation, Hero Banner, Header, DNS, redirect, hosting or deployment setting was changed.
- The current noindex pages remain accessible by direct URL according to the existing strategy; do not infer that Google has already recrawled them.
- `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md` require exact file-specific approval before website source changes.


## Documentation reconciliation — 11 December 2026

This is a preserved historical source comparison dated 29 November 2026. The counts, page behavior, and recommendations have not been re-run against the current website in this documentation-only reconciliation. In particular, do not interpret the report as current Google indexing status or current runtime parity. Before any implementation, inspect the current files and run browser-level tests. No website source changes are authorized by this report.
