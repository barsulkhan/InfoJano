# InfoJano — Tool Family Consolidation Plan

**Date:** 29 November 2026  
**Repository:** https://github.com/barsulkhan/InfoJano  
**Original research branch:** `docs/tool-family-consolidation-plan-2026-11-29`  
**Reconciled documentation branch:** `docs/reconcile-tool-family-docs-2026-12-11`  
**Purpose:** Keep useful tool functionality available to visitors while reducing thin, overlapping search landing pages that may contribute to a low-value-content impression.

## Decision already implemented

- 33 Number-to-Words and Percentage satellite pages were set to `noindex,follow` and removed from `sitemap.xml` and `sitemap.txt` in PR #391.
- The pages were not deleted, redirected, or hidden from direct visitors. Their existing URLs remain intended to work.
- The main English pages `number-to-words.html` and `percentage.html` remain indexable.
- Do not reverse the noindex treatment or delete any satellite page without a separate review.

## Source inspection on 29 November

### `number-to-words.html`

The main page already exposes:
- Indian / international number-system selection
- conversion mode and currency selection
- letter-case selection
- bulk multi-line conversion
- copy, speech, TXT, CSV and print actions
- links to related specialist pages

The main page therefore already covers several overlapping use cases. The remaining specialist pages include genuinely different intents, particularly Hindi/Bengali output and cheque/currency-specific wording. These must not be removed merely because they are in the same family.

### `percentage.html`

The main page already has a mode selector, three numeric inputs, precision control, optional live calculation, calculate/reset/copy/share actions, and history controls. It links to specialist pages for reverse percentage, increase/decrease, discount, profit/loss, exam marks, target marks, successive changes, fraction/decimal conversion and GST.

Some linked tasks may be distinct enough to deserve a dedicated tool experience. A noindex decision is reversible and does not imply that the feature should be deleted.

## Safe implementation strategy

1. Keep all 33 existing noindex pages available by direct URL for now.
2. Keep the two English family hub pages indexable.
3. Before any consolidation, compare each satellite page's actual UI, JavaScript calculation, input constraints, output format, and edge cases against the hub page.
4. Classify every satellite as:
   - **Already covered:** same function can be accessed in the hub with equivalent outputs.
   - **Distinct feature:** different task or output; retain the functionality and consider adding it as a mode/tab inside the hub.
   - **Language-specific:** preserve language-specific wording and script support; do not fold into English-only output.
   - **Specialist workflow:** preserve cheque, currency, tax, or other domain-specific conventions if materially different.
5. If an integration is approved, change only the named hub/satellite files. Preserve each existing calculator's formula, validation, rounding, keyboard behavior, accessibility labels, copy/export behavior and deep-link expectations.
6. Do not delete, rename, redirect, or hide a satellite URL from visitors as part of this phase. Any later URL consolidation needs its own redirect and backlink/internal-link plan.
7. Run browser-level regression checks for each affected mode before proposing deployment. Source inspection alone is not runtime verification.

## Current source-review findings

| Family | Main page already supports | Important specialist intents needing comparison |
|---|---|---|
| Number to Words | number systems, currency/mode selection, case, bulk conversion, copy/speak/export/print | Hindi, Bengali, cheque conventions, decimals, reverse words-to-number, large-number explanation |
| Percentage | multi-mode calculation, precision, live calculation, history, share/copy | reverse percentage, percentage difference, profit/loss, exam/target marks, successive changes, fraction/decimal, GST |

## Scope protection

- Hero Banner, Header and Navigation must remain untouched.
- Do not change homepage, shared header/footer, global styles, routing, DNS, redirects, hosting or deployment settings in this plan.
- This document is an audit/plan only. No website HTML/CSS/JavaScript or sitemap changes were made in this batch.
- `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md` require file-specific approval before tracked website files are edited. The owner's agreement to the general strategy is not treated as approval for unspecified code edits.

## Next decision point

After this page-by-page comparison is complete, request approval naming the exact files and exact feature(s) to integrate. Recommended first implementation candidate: review whether the Number-to-Words hub can expose its already-existing bulk/currency/number-system capabilities more clearly before adding any new code. No feature integration is approved by this plan alone.


## Completed page-by-page comparison — 29 November 2026

The detailed comparison of all 33 noindex satellite pages is saved in `docs/TOOL_FAMILY_PAGE_COMPARISON_2026-11-29.md`.

Key results:
- Number-to-Words: 12 of 15 satellite pages substantially duplicate existing hub controls; Bengali/Hindi language support must be preserved and compared; Words-to-Number is a distinct reverse-conversion task not found in the hub's current markup.
- Percentage: 16 of 18 satellite pages match existing hub modes; percentage-to-fraction is a distinct output missing from the hub, and Portuguese is a distinct localized experience.
- Keep the separate `percentage-change.html`, `discount.html`, and `gst-calculator.html` specialist tools. The Discount page includes a smart offer comparison workflow beyond the hub's basic discount mode.
- Continue to keep the 33 pages noindex but visitor-accessible. No page deletion, redirects, or visitor-facing disabling.
- Source inspection only. No browser regression test or website source edit was performed.
- Potential later code change: add a fraction-output mode to `percentage.html`, only after exact file-specific approval and browser testing. No code change is approved by this audit alone.


## Documentation reconciliation — 11 December 2026

This document preserves the historical 29 November plan. It was copied to a branch created from the then-current `main` to avoid importing unrelated branch commits. Treat the findings above as a dated static source-review snapshot, not as proof of current live directives, indexing, or runtime behavior. Re-verify the affected source files and live URLs before implementation. This document authorizes no website-code changes.
