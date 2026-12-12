# InfoJano — Next Chat Handoff
**Updated:** 11 December 2026, late evening IST  
**Live site:** https://infojano.com  
**Repository:** https://github.com/barsulkhan/InfoJano  
**Main baseline:** `a172382d3825705c710ce77b2a6ce1d53dd355c7`  
**Working branch:** `quality/all-pages-audit-and-fixes-2026-12-11`  
**Working PR:** https://github.com/barsulkhan/InfoJano/pull/426  
**PR status:** Open, Draft, not merged, not deployed. Latest observed head at handoff preparation: `c71448b9a1db64822e67da7d4b51c9bbae9c05db`.

## Next batch after current QA

Proceed with `number-to-words-indian.html`, `number-to-words-international.html` and `bulk-number-to-words.html`. Preserve each page's documented `noindex,follow` directive and sitemap exclusion. Check distinct Indian/International/bulk behavior, avoid duplicate padding, and do not change calculator logic without explicit approval. Hindi Number-to-Words is a separate later language-specific batch.

## Latest checkpoint — 11 December 2026

Application-source/test commit: `36a50b245123a59a5dce2e396288af141b701cbb`. Number-to-Words currency art now shows only India/US and INR/USD, and the regression test asserts that. The test file was rebuilt from the clean pre-number-conversion baseline after an earlier malformed insertion; the inline syntax check passed on run #140. Tool Regression #140 is still running, Social QR #89 passed, Global Footer QA #720 passed, and APK build #1407 remains in progress. Do not report Tool Regression as passed until its run concludes. PR #426 is still Draft; no merge or production deployment.

## Number-to-Words findings and current QA

The Number to Words page has two known logic defects that were not changed because calculator logic is protected: INR cheque output pluralizes “paise” as “paises”, and Indian scale labels beyond “ant” can fall back to a generic “group” label. Keep the main Number to Words page off the fully-ready/indexing list pending explicit approval for a narrow logic fix. The reverse Words-to-Number satellite remains `noindex,follow` and is absent from the sitemap.

Latest app source head: `8ec3c32ea96a4cc89173b8fe2c79baa7288f92fb`. Tool Regression run #135 and Social QR run #84 were still in progress at the time of this handoff update; Global Footer QA #715 passed; APK build #1402 was in progress. Do not claim current-head QA success until confirmed.

Cloudflare automatically created a PR preview for the separate `infojano-shortlink-api` Worker on earlier commit `aab5fd8` (preview URL `https://6584a515-infojano-shortlink-api.barik8420.workers.dev`). This is a PR preview, not a production deployment or merge. No manual Cloudflare deployment was performed.

## Word Converter blocker and revised next batch

A focused source audit found that final Word Converter exports require an explicit third-party upload consent and a configured HTTPS Worker URL; there is no browser-only final-export path despite the current page copy. The backend Worker allows only the GitHub Pages Origin, not `https://infojano.com`, and the Worker README requires Cloudflare rate limiting on `POST /convert` before public use. No backend/configuration change was made. Keep Word Converter blocked pending separate approval, correct privacy copy and real custom-domain integration QA.

Revised next batch: `number-to-words.html` and `words-to-number-converter.html`. Keep `words-to-number-converter.html` noindex. Verify actual number/decimal/currency/grouping boundaries and reverse parsing. The documentation update is separate from the previously tested application-source head; no application logic was changed by this note.

## Latest continuation update — 11 December 2026

This section supersedes earlier head/CI status notes below.

- Latest verified source head: `72248092e76ce8b3fbc8279113496ee6cfb027e4`.
- PR #426 remains Open, Draft, mergeable, not merged and not production-deployed.
- Completed source and automated browser QA batches: Tip Calculator, Image Resizer, Image Compressor, Image-to-PDF, PDF-to-JPG, PDF Page Extractor, QR Maker, QR Scanner and Social QR Maker.
- Robots/title-only corrections: `number-to-words-indian.html`, `hindi-number-to-words.html`, `percentage-pt-br.html`; all remain noindex and are not indexing candidates.
- Tool Regression Browser Tests #130: 138 passed, 0 failed, Chromium desktop/mobile. Social QR Browser Tests #79: 47 passed, 1 skipped, 0 failed. Global Footer QA #710: passed. APK build #1397 was still in progress at the last check.
- The QR batch tests include UPI payload generation, QR Maker PNG decoding through QR Scanner, and Link-in-Bio page data validation.
- Manual visual/device, full accessibility and Lighthouse review are still pending; do not call the pages fully audited solely from automated tests.
- Potential owner-side GSC review candidates after manual review: `tip-calculator.html`, `image-resizer.html`, `image-compressor.html`, `image-to-pdf.html`, `pdf-to-jpg.html`, `extract-pdf-pages.html`, `qr-maker.html`, `qr-scanner.html`, `social-qr-maker.html`. No indexing request was submitted.
- Sitemap conflict remains blocked pending explicit owner permission. No sitemap changes, merge or production deployment were made.
- Next batch: `number-to-words.html` and `word-converter.html`. Preserve Word Converter's third-party iLoveAPI consent/data-transfer behavior; do not modify its conversion workflow.

## User's current goal
Complete a careful quality audit and remediation of all InfoJano pages before the owner deploys them. Create and maintain one master checklist. Work in batches of 2–3 pages, verify each batch, and keep a record of completed, pending, blocked and manual-owner actions. The owner will handle Google Search Console indexing requests. Do not rush or claim all pages are fixed until evidence supports it.

## Verified page inventory
- 117 root-level HTML files total.
- 112 user-facing tools/calculators/converters/guides.
- 4 core site/support pages: homepage, 404, Contact, Privacy Policy.
- 1 Google Search Console verification HTML file (not a content page).
- 1 historical backup under `backups/` (excluded from live-page scope).
- Current inventory and work register: `docs/INFOJANO_ALL_PAGES_QUALITY_AUDIT_2026-12-11.md`.

## Work completed in this session
1. Created the full all-pages audit register with the 112-page checklist, work priorities, per-page QA criteria, protected boundaries and source-scan observations.
2. Rechecked the existing 33-page noindex register from `docs/NOINDEX_PAGE_REGISTER_2026-11-29.md` against current `main`.
3. Found that 30 of the 33 registered satellite pages already had `noindex,follow`; three did not:
   - `number-to-words-indian.html`
   - `hindi-number-to-words.html`
   - `percentage-pt-br.html`
4. Restored `noindex,follow` for those three pages on the working branch.
5. Improved `tip-calculator.html` explanatory content: tax/service charge calculations, tip basis, weighted splits, worked example and clear rounding-difference explanation. Added rounded-share total and difference to the result and copy summary.
6. Clarified titles for `number-to-words-indian.html` and `hindi-number-to-words.html`.
7. Added two Playwright regression tests for tax-inclusive custom weighted shares and rounded-up split differences. Updated the QA README.
8. Updated the audit register with these findings and opened Draft PR #426.

## Critical unresolved sitemap conflict
The working branch's `sitemap.xml` still contains exactly these three pages which are now marked `noindex,follow`:
- `number-to-words-indian.html`
- `hindi-number-to-words.html`
- `percentage-pt-br.html`

The other 30 registered noindex satellite pages are absent from the sitemap. The older register says all 33 satellite pages should be omitted from XML and text sitemaps. This mismatch is documented in the audit register. **Do not edit `sitemap.xml` until the user explicitly approves sitemap changes.** Ask for that approval before resolving it. Do not request indexing for these noindex pages.

## CI status at handoff preparation
- Static inline-JavaScript syntax check passed on commit `63cff293a19f4112d53655eda056ed77baaf923d`.
- Global footer QA passed on commits `63cff293a19f4112d53655eda056ed77baaf923d` and `a7bd7efb3de63b7e391691722bf54577bfc6f449`.
- Tool Regression Browser Tests was still in progress on latest code commit `a7bd7efb3de63b7e391691722bf54577bfc6f449` at the last check; check its final outcome before reporting.
- Automatic APK build was also in progress for that commit; this is CI only, do not resume APK/app development.
- Handoff documentation was added afterwards in commit `c71448b9a1db64822e67da7d4b51c9bbae9c05db`; no source code changed after the `a7bd7e` code commit.
- No visual screenshot QA or Lighthouse result has been established yet.
- Do not claim browser tests passed until the exact latest PR head has a successful run.

## Protected project boundaries
- Do not change homepage `index.html` Header/Hero/banner or shared navigation/header.
- Do not change ID Card Studio / Voter ID / Aadhaar / Ayushman / Digital Ration Card crop, print, size, or PDF workflows.
- Preserve Voter ID 85 × 55 mm at 300 DPI.
- Do not change unrelated calculator logic, CSS/JS, sitemap, robots, service worker, manifest, configuration, DNS, Cloudflare or deployment without explicit scope approval.
- No production deploy; owner will deploy after reviewing and approving the finished work.
- Do not merge PR #426 without explicit approval.
- Do not request Google indexing; owner does that manually.
- AdSense review was already submitted; do not resubmit.
- Work only on the website; APK/desktop app work is paused.
- Be exact and transparent about evidence and QA. No claims of complete remediation or guaranteed AdSense approval.

## Next actions
1. Check the latest PR #426 head and all GitHub Actions runs; inspect failed logs if any.
2. Fix any first-batch defects exposed by tests; rerun checks on the exact new head.
3. Resolve the sitemap conflict only after explicit owner approval.
4. Continue the page-by-page audit for all 112 user-facing pages. Prioritize by actual usefulness, distinct search intent, tool correctness, duplicate/thin content, privacy/trust, mobile UX and SEO—not by word count.
5. Research competitors and Google guidance for each tool family before changing pages. Do not pad pages with generic FAQs.
6. Work in batches of 2–3 pages. Add exact file diffs and test evidence to the register and work log.
7. Build a final list separating: fixed and tested; fixed but tests pending; noindex/redirect pages; intentionally protected; owner manual actions; still blocked.
8. Only after the entire approved scope is complete and QA evidence is recorded, prepare a final report and ask the owner to review before deployment.

## Suggested first message in the next chat
“InfoJano-এর all-pages quality audit ও remediation কাজ চালিয়ে যাও। প্রথমে PR #426-এর latest head, pending/finished GitHub Actions এবং audit register আবার পড়ে বর্তমান অবস্থা যাচাই করো। একই নির্দেশনা পুনরায় জিজ্ঞেস কোরো না। Sitemap পরিবর্তনের জন্য আলাদা অনুমতি না পাওয়া পর্যন্ত সেটি বদলাবে না। Website-only scope বজায় রেখে ২–৩টি পেজের ব্যাচে কাজ করো; প্রতিটি ব্যাচে source audit, tool correctness, mobile UX, SEO/content uniqueness এবং browser QA প্রমাণসহ ঠিক করো। Homepage Header/Hero, shared navigation এবং protected print/crop workflows স্পর্শ করবে না। সব কাজ শেষে completed/pending/blocked/manual indexing তালিকা ও final handoff দেবে।”


## Latest continuation — 11 December 2026

- Current PR head at handoff update: `43fa5cc0f3bc9a9c1bf5e11f86aaf2f50cde2bd2`.
- Audited `percentage.html`, `discount.html` and `gst-calculator.html`. Existing descriptions, examples and disclaimers were broadly consistent with the actual modes; no page or calculator code was changed in this pass.
- Added five Playwright tests for percentage modes and zero-denominator validation, discount/reverse-rate calculations, two-offer comparison with coupon/tax order, GST inclusive/exclusive calculations and negative-price validation.
- Tool Regression #143 on the previous source commit `7360b25aa4846b5360da0235086cb35c9638810d` completed successfully: **158 passed, 0 failed**. This does not include the five tests added afterwards.
- Exact-head Tool Regression #144 on `43fa5cc0f3bc9a9c1bf5e11f86aaf2f50cde2bd2` was in progress at handoff update; check it before marking this batch passed.
- Global Footer QA #724 passed on the current commit. Social QR #93 and APK Build #1411 were still running; APK workflow is automatic CI only.
- Percentage, Discount and GST pages are not currently marked indexing candidates; wait for exact-head tests and manual mobile/accessibility review.
- Continue next with 2–3 pages from the percentage/finance group after checking #144. Preserve the noindex register and do not change sitemap without separate approval.
- Known blockers remain: Number-to-Words INR “paises” pluralization and Indian grouping generic “group” fallback need explicit approval before logic changes; Word Converter remains blocked on consent/CORS/rate-limit/provider-retention review; sitemap/noindex mismatch remains pending explicit approval.
- PR #426 stays open, Draft and not merged/deployed. No Search Console indexing request or AdSense resubmission.


## Latest continuation — 12 December 2026

- PR #426 remains open and Draft. Source/test commit for the latest loan-calculator batch: `ab2caa4556471fd3e0385b4eb55ea89dff3c8485`.
- Audited and updated `emi.html`, `loan-interest.html`, and `loan-eligibility.html`; changes are limited to page copy, metadata, FAQ/structured FAQ, and accessibility markup. No CSS, calculator JavaScript, calculation logic, sitemap, robots or configuration changes.
- EMI: disclosed that Fixed/Floating is a scenario label only and the entered rate remains constant; clarified flat-rate versus reducing-balance formulas; added polite atomic live announcements to result metrics.
- Loan Interest: clarified the difference between the simple-interest illustration and the separate reducing-balance EMI schedule; linked RBI's FAME financial education booklet warning about simple-interest loan claims; retained the not-APR distinction for monthly-rate annualisation.
- Loan Affordability: clarified the actual budget inputs and that this is not a lender eligibility decision; checked the worked example (₹16,000 estimated new EMI, ₹6,000 remaining cash).
- Added six Playwright tests covering EMI methods, floating-rate disclosure, simple interest and reducing-balance schedule, annualised rate caveat, affordability arithmetic and invalid input boundaries.
- Exact-head Tool Regression #152 on `ab2caa4556471fd3e0385b4eb55ea89dff3c8485` completed successfully: **180 passed, 0 failed** across Chromium desktop and mobile; inline JavaScript syntax validation passed for 132 blocks across 118 HTML pages. Global Footer QA #732, Social QR #101 and automatic APK Build #1419 also passed.
- The three pages are currently indexable by source metadata and present in `sitemap.xml`; do not add to the final indexing-candidate list until the latest browser run and manual mobile/accessibility checks pass.
- Previous exact-head QA #145 on `71e7f8919133152d941510dc1fbd888644341178` passed; Social QR #94 and Footer QA #725 also passed.
- Continue in 2–3 page batches after verifying #152. Preserve all noindex directives and do not change the sitemap without explicit approval.
- Outstanding blockers remain: Number-to-Words INR “paises” and generic “group” output need explicit logic-change approval; Word Converter remains blocked on consent/CORS/rate-limit/provider-retention review; three noindex pages still conflict with sitemap and need explicit sitemap approval.
- No merge, production deployment, Search Console indexing request or AdSense review resubmission.


## Latest continuation — 12 December 2026, next batch

- PR #426 latest previous head `29fc81086eb4edf614451d83499b05614de66957`: Tool Regression #155 passed **180/180** on Chromium desktop and mobile; inline JS syntax check passed for 132 blocks across 118 HTML pages. Social QR #104, Global Footer QA #735 and automatic APK Build #1422 passed.
- Started the next approved-scope batch using three files from the 13 HTML files previously authorized in PR #400: `savings.html`, `unit-converter.html` and `barcode-scanner-online.html`.
- Savings copy now accurately explains effective annual return conversion, monthly compounding and end-of-month contributions; example arithmetic rechecked at ₹22,926.53 projected balance and ₹926.53 illustrative growth.
- Unit Converter copy now states that Area and Volume are not selectable categories; supported categories remain Length, Weight and Temperature.
- Barcode Scanner landing CTA now opens the shared QR/barcode scanner directly at its controls; the page clarifies the shared scanner's ZXing multi-format fallback and device/browser-dependent support.
- Added five Playwright tests for savings projection and validation, unit conversions and blank input, and barcode CTA navigation.
- Source/content commit sequence: `b39c7e85648b29715feed1cdd5bcdcd77fe30e98` (Savings), `ae022f52ca8ae431d2e2557cedf7f775e06e9fcf` (Unit Converter), `4ed2dd3d34686494284508c6c4d844f332fd41dd` (Barcode landing page), `01aa615aec4b853d6e262b55c095db01992aa728` (tests).
- Exact-head CI for `01aa615aec4b853d6e262b55c095db01992aa728` is pending. Do not mark this batch passed until Tool Regression and related exact-head checks conclude.
- No CSS, JS calculator/scanner logic, configuration, sitemap, robots, homepage Header/Hero, shared navigation or protected print/crop workflow changed. No merge, production deployment, Search Console indexing request or AdSense resubmission.
- Keep manual mobile/accessibility review pending before any indexing-candidate decision.


## Latest continuation — 12 December 2026, batches 16–17

### Batch 16 — Savings / Unit Converter / Barcode Scanner
- Content changes: `savings.html`, `unit-converter.html`, `barcode-scanner-online.html`.
- Added five tests. Initial Tool Regression #158 on `c7385407` had 188 passed and 2 failed: both failures were the stale Barcode Scanner href expectation (`qr-scanner.html` versus the updated `qr-scanner.html#scanner-tools`). The actual landing-page link and scanner target were correct.
- Fixed the stale test assertion in commit `c285e2922d517561d38e0f013f9f91d5c4e66efb`.
- Exact-head Tool Regression #159 on c285 is running; check result before marking Batch 16 passed. Social QR #108, Footer QA #739 and APK Build #1426 were also started for c285; Footer QA #739 passed, others were pending at last check.

### Batch 17 — Portuguese Discount / Document Studio / QR Choice
- `discount-pt-br.html`: corrected currency-input wording and clarified no currency conversion; results are pt-BR formatted.
- `document-studio.html`: replaced inaccurate “Add Images” hero chip with “Live Page Preview”; no editor/export code changed.
- `qr-choice.html`: audited; no change justified.
- Added three Playwright tests for pt-BR discount arithmetic/validation and Document Studio feature-claim accuracy.
- Commits: `27d9f37d5dccdf1ae9dad405ea09705b768e5779`, `b5e9f6c40b8bd9cdc9934a8d3a9fe8cb82c7e843`, `4b27a3b154d11580fc903deb6185db80f30a0304`.
- Latest PR head: `4b27a3b154d11580fc903deb6185db80f30a0304`. Check exact-head CI before claiming success.

### Fixed project rules
- Only work within the 13 HTML files explicitly approved in PR #400, and keep changes to content/meta/FAQ/internal links/accessibility markup plus tests/docs. No CSS/JS/calculator/editor/scanner logic, config, sitemap, robots, protected print/crop workflows, shared navigation or homepage Header/Hero edits.
- Keep batches at 2–3 pages; test every batch. Separate corrected/pending/indexing-candidate lists. Do not make Search Console indexing requests, merge, deploy, or resubmit AdSense.
- Do not call the entire 112-page audit complete; many pages remain.


## Latest verified handoff — 12 December 2026

### Current PR state
- PR #426: https://github.com/barsulkhan/InfoJano/pull/426
- Working branch: `quality/all-pages-audit-and-fixes-2026-12-11`
- Latest application/test head before this documentation update: `25ae972d8d992753377d70692e0db704c85f35ac`.
- PR remains open and Draft; not merged or deployed. User will publish/live themselves.

### Latest completed source batches
1. Savings / Unit Converter / Barcode Scanner: corrected page content and navigation, five regression tests. Exact Tool Regression #159 passed **190/190** on desktop/mobile; Social QR #108, Footer QA #739 and APK Build #1426 passed.
2. Portuguese Discount / Document Studio / QR Choice: corrected Brazilian currency wording and removed inaccurate Add Images chip; QR Choice audited with no edit. Three tests added. An initial Playwright assertion failed due strict-mode on a multi-element locator; fixed by targeting the second chip directly. Exact Tool Regression #163 passed **196/196** on desktop/mobile; Social QR #112, Footer QA #743 and APK Build #1430 passed.
3. Full exact-head syntax check: **132 inline JS blocks across 118 HTML pages passed**.

### Approved 13-file scope
- Source/audit scope from PR #400: `barcode-scanner-online.html`, `discount-pt-br.html`, `document-studio.html`, `extract-pdf-pages.html`, `gst-calculator.html`, `image-compressor.html`, `image-resizer.html`, `image-to-pdf.html`, `qr-choice.html`, `qr-scanner.html`, `savings.html`, `social-qr-maker.html`, `unit-converter.html`.
- All 13 have been source-audited; changes were limited to content/meta/FAQ/accessible markup/internal navigation and Playwright tests/docs. Some pages were correctly left unchanged where no content defect was found.
- This is **not** completion of the full 112-page audit.

### Pending work
- Manual real-device visual review, keyboard navigation, screen-reader review, content/privacy review and Lighthouse/PageSpeed where practical.
- Keep sitemap/noindex conflict blocked pending explicit owner approval.
- Keep Number-to-Words logic defects blocked pending explicit approval.
- Keep Word Converter Worker/API review blocked pending CORS/consent/rate-limit/provider-retention review.
- AdSense Low Value Content issue remains; do not resubmit review.
- No Search Console indexing requests, merge, production deployment or protected workflow changes.

### Instructions for next chat
Continue InfoJano from this handoff, not from scratch. First verify the current PR head and exact-head CI after this documentation commit. Then continue manual QA of the approved 13 pages and the wider 112-page audit in 2–3 page batches. Keep corrected, pending and provisional indexing-candidate lists separate. Never claim all 112 pages are complete. User will handle indexing requests and live deployment.
