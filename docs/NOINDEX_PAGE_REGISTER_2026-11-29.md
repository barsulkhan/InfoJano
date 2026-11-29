# InfoJano — Temporarily Excluded / Noindex Page Register

**Checked:** 29 November 2026  
**Repository:** `barsulkhan/InfoJano`  
**Purpose:** Keep one clear inventory of pages intentionally excluded from Google indexing, so they are not accidentally repeated, reworked, deleted, or returned to the sitemap without review.

## Summary

| Group | Count | Current treatment |
|---|---:|---|
| Number-to-Words satellite pages | 15 | `noindex,follow`; not listed in XML or text sitemap; direct URLs retained |
| Percentage satellite pages | 18 | `noindex,follow`; not listed in XML or text sitemap; direct URLs retained |
| Legacy Word format shortcut pages | 3 | `noindex,follow`; redirect to the matching format option in `word-converter.html` |
| **Total tool-related URLs currently excluded from indexing** | **36** | **33 direct-use satellite pages + 3 redirect shortcuts** |
| Custom not-found page | 1 | `404.html` has `noindex,follow`; expected behavior, not counted as a paused tool |

**Important:** “Noindex” does not mean the tool page was deleted or disabled for visitors. The 33 satellite tools remain in the repository and are intended to remain directly usable by URL. The three Word format pages are shortcuts that redirect to the Universal Word Converter. The 404 page is a normal not-found utility page and is not part of the 36 tool-related URLs.

## A. Number-to-Words — 15 pages

| # | Page | Main function / note |
|---:|---|---|
| 1 | `number-to-words-indian.html` | Indian number grouping |
| 2 | `number-to-words-international.html` | International number grouping |
| 3 | `rupees-in-words.html` | Rupees and paise in words |
| 4 | `dollars-in-words.html` | Dollars and cents in words |
| 5 | `cheque-amount-in-words.html` | Cheque amount wording |
| 6 | `decimal-number-to-words.html` | Decimal number wording |
| 7 | `bulk-number-to-words.html` | Bulk / multiple number conversion |
| 8 | `words-to-number-converter.html` | Reverse conversion: words to digits |
| 9 | `hindi-number-to-words.html` | Hindi language landing page |
| 10 | `bengali-number-to-words.html` | Bengali language converter |
| 11 | `ordinal-number-converter.html` | Ordinal wording (first, second, etc.) |
| 12 | `million-billion-converter.html` | Million / billion grouping |
| 13 | `lakh-crore-converter.html` | Lakh / crore grouping |
| 14 | `number-to-words-uppercase.html` | Uppercase / letter-case formatting |
| 15 | `number-to-words-for-cheque.html` | Cheque wording variant |

## B. Percentage — 18 pages

| # | Page | Main function / note |
|---:|---|---|
| 1 | `percent-of-number-calculator.html` | Find X% of a number |
| 2 | `what-percent-calculator.html` | Find what percent one value is of another |
| 3 | `reverse-percentage-calculator.html` | Find original value from a percentage |
| 4 | `percentage-increase-calculator.html` | Percentage increase |
| 5 | `percentage-decrease-calculator.html` | Percentage decrease |
| 6 | `percentage-difference-calculator.html` | Percentage difference |
| 7 | `increase-decrease-by-percentage-calculator.html` | Increase / decrease a value by a percentage |
| 8 | `original-price-before-discount-calculator.html` | Original price before discount |
| 9 | `profit-loss-percentage-calculator.html` | Profit or loss percentage |
| 10 | `exam-marks-percentage-calculator.html` | Exam marks percentage |
| 11 | `target-marks-calculator.html` | Target marks required |
| 12 | `percentage-of-percentage-calculator.html` | Percentage of a percentage |
| 13 | `repeated-percentage-change-calculator.html` | Repeated percentage change |
| 14 | `successive-percentage-change-calculator.html` | Two successive percentage changes |
| 15 | `percentage-to-decimal-converter.html` | Percentage to decimal |
| 16 | `percentage-to-fraction-converter.html` | Percentage to fraction |
| 17 | `remove-gst-from-total-calculator.html` | Remove GST / tax from inclusive total |
| 18 | `percentage-pt-br.html` | Portuguese (Brazil) percentage experience |

## C. Legacy Word format shortcut pages — 3 pages

These are not separate full converters. They redirect to the Universal Word Converter with the relevant format selected.

| # | Page | Destination |
|---:|---|---|
| 1 | `word-to-pdf.html` | `word-converter.html?format=pdf` |
| 2 | `word-to-jpg.html` | `word-converter.html?format=jpg` |
| 3 | `word-to-png.html` | `word-converter.html?format=png` |

## D. Expected not-found page — separate from the paused tools

- `404.html` — has `noindex,follow`. This is appropriate for a custom not-found page and is **not** counted among the 36 tool-related URLs.

## Pages intentionally kept indexable / not part of this list

The source comparison identifies these related tools as separate useful pages and they should not be mistaken for paused pages:

- `number-to-words.html` — main Number-to-Words hub.
- `percentage.html` — main Percentage hub.
- `percentage-change.html` — specialist percentage-change tool.
- `discount.html` — discount and offer-comparison tool.
- `gst-calculator.html` — specialist GST calculator.

The three Word format shortcuts point into `word-converter.html`, which remains the main format-conversion destination.

## Verification basis and limits

- The 33 Number-to-Words and Percentage page names and their noindex treatment are recorded in merged PR #391 and the source comparison report `docs/TOOL_FAMILY_PAGE_COMPARISON_2026-11-29.md` (PR #392 branch).
- PR #391 records that all 33 satellite pages were checked for `noindex,follow` and removed from both XML and text sitemaps.
- The current `sitemap.xml` and `sitemap.txt` contain the primary tool pages and do not list the 33 satellite pages.
- Repository code search on the current main source also found `noindex,follow` on the three Word format redirect shortcuts and on `404.html`.
- This is a source/repository inventory, not a live Google index-status report. Google may take time to recrawl and remove previously indexed URLs. No claim is made that all 36 have already disappeared from search results.
- Do not delete, redirect, re-enable indexing, or add these URLs back to the sitemap without a separate review and explicit owner approval.
