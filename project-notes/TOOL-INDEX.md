| PDF Digital Signature Validator | tools/pdf-signature-validator/ | Development scaffold in progress — FastAPI/pyHanko API skeleton, noindex frontend preview, pytest CI PASS (7 tests); Node syntax CI PASS; Docker build CI PASS; CCA IOG v4.1 implementation/test matrix drafted; no CCA trust bundle, signed-PDF evidence, final verdict or live API | 2026-12-15 | Implement hardened CRL/OCSP + timestamp/path policy; resolve multipart temporary-file handling; build signed-PDF corpus; runtime/browser/security QA; hosting decision before any release |
| InfoJano Homepage — Claude Artifact reference | tools/homepage-redesign/ | In progress — rebuilt on `redesign/claude-artifact-homepage` from supplied Claude Artifact; 26 tool cards/search/SEO links preserved; static ID/anchor checks pass; browser QA and deployment pending | 2026-12-03 | Review PR and complete real-browser desktop/mobile QA before merge/deployment |\n| Photo Print Studio | tools/photo-print-studio/ | In progress — research GO; local-first MVP source + homepage tool-grid card, sitemap and service-worker integration added; functional/browser/physical print QA pending | 2026-12-03 | Run source/runtime and browser QA; verify exact 300 DPI exports and physical print scale; QR intake deferred to Phase 2 |

| USA + India SEO Competitor Research | SEO opportunity dossier | Research saved — limited GSC sample (Nov 13–15 only), source audit and public competitor-page review; recommendations only; no implementation/deployment | 2026-11-17 | Obtain full date-scoped GSC export + URL Inspection; approve page-specific copy/product changes before PR |
| Social Media QR Maker | tools/social-qr-maker/ | Automated browser QA + QR PNG decoding PASS — GitHub Actions #44133825130: 15 passed, 1 expected skip, 0 failed; 12 platforms + Bundle + Link-in-Bio payloads decoded on desktop/mobile Chromium; physical scan/manual screen-reader/deployment checks pending | 2026-11-17 | Optional physical-device QR scan and manual screen-reader review; production deployment requires separate release verification |
| Add or Subtract Date Calculator | tools/add-subtract-date-calculator/ | In progress — functional calculator embedded in existing SEO page; Node syntax/date arithmetic checks pass; Pages workflow #2642 SUCCESS; browser QA pending | 2026-11-15 | Complete browser QA; verify Pages deployment; then review related date-page CTA consistency |
| Elapsed Time Calculator | tools/elapsed-time-calculator/ | In progress — US Work Hours/Time Card SERP review recommends one consolidated concept; US Date & Time Duration review finds overlap with existing Date + Time mode; no additional elapsed/date-time URL justified; quantitative metrics/GSC unavailable; desktop visual QA pending | 2026-11-15 | Complete desktop visual QA when browser access is available; revisit US metrics/GSC when reliable data is available |

Last updated: 2026-11-15

এই index-এ প্রতিটি tool-এর tracking folder, সামগ্রিক অবস্থা, সর্বশেষ কাজের তারিখ এবং পরবর্তী পদক্ষেপ থাকবে। বিস্তারিত ইতিহাস সংশ্লিষ্ট tool-এর README.md-তে। নতুন chat শুরুতে [SESSION-START-PROMPT.md](SESSION-START-PROMPT.md) ব্যবহার করো। Workflow উন্নয়নের প্রস্তাব: [WORKFLOW-IMPROVEMENT-PLAN.md](WORKFLOW-IMPROVEMENT-PLAN.md)। প্রতিটি tool-এর development-এর আগে [TOOL-RESEARCH-STANDARD.md](TOOL-RESEARCH-STANDARD.md) অনুসারে country-wise keyword ও competitor research বাধ্যতামূলক।

| Tool | Tracking folder | Overall status | Last updated | Next action |
|---|---|---|---|---|
| Elapsed Time Calculator | tools/elapsed-time-calculator/ | In progress — calculator + guide source checks PASS; ET-011 five-entry cap runtime PASS; Pages workflow #2550 SUCCESS; follow-up SERP/localization research and 16 static source checks saved; remaining desktop/responsive/accessibility/DST QA pending | 2026-11-15 | Run remaining desktop/responsive browser QA; keyboard/focus, screen-reader, copy/share end-to-end and DST runtime checks |
| Work Hours & Shift Calculator | tools/work-hours-calculator/ | In progress — MVP source review plus strict calendar-date and daily-threshold validation fixes committed; WH-001–WH-010 runtime/browser QA and current deployment verification pending; GO for one Work Hours page, no separate Time Card/Timesheet URLs; metrics N/A | 2026-11-15 | Run WH-001–WH-009 functional/CSV/localStorage tests, then mobile/desktop/accessibility QA and live URL check |


### 2026-11-15 — SEO page hero design requirement recorded
- User clarified that future Elapsed Time Calculator SEO landing pages must use the existing calculator hero as the exact design reference; the homepage hero is not an acceptable substitute. Existing guide is intentionally not being revised now.
- Research still supports only the calculator + guide two-page architecture. CARD-010 remains conditional; no extra page should be created without distinct intent/demand evidence.
- Detailed decision saved in tools/elapsed-time-calculator/README.md and NEW-CHAT-HANDOFF.md.


### 2026-11-15 — QA continuation status
- Re-fetched calculator, guide, sitemap and QA log; no new runtime/browser test was run because no interactive browser session is connected. Latest source/formula results remain unchanged.
- Five-entry history runtime, desktop/responsive, keyboard/focus, screen-reader, copy/share and DST checks remain pending. Detailed status in tools/elapsed-time-calculator/README.md and QA-TEST-LOG.md.


### 2026-11-15 — Elapsed Time Calculator five-entry history cap runtime PASS
- User-supplied sequential live mobile screenshots verify that after adding a sixth distinct calculation, Recent Calculations still displays exactly five; newest entry is first and the prior oldest entry is removed.
- ET-011 recorded PASS in the tool QA log. Remaining desktop/responsive/accessibility/DST checks are still pending.


### 2026-11-15 — QA status correction
- ET-011 five-entry history cap is runtime PASS from sequential user screenshots; remove it from pending lists. Remaining QA is desktop/responsive, keyboard/focus, screen-reader, copy/share end-to-end and DST runtime.


### 2026-11-15 — QA status clarification
- User confirms copy/share and screen-reader tests were already completed. Removed them from the pending list; do not ask to repeat them.
- Desktop visual QA is the remaining explicit manual check.


### 2026-11-15 — USA-first Elapsed Time SEO research started
- User set USA as the primary audience. Preliminary US keyword estimates and three page concepts are saved in `tools/elapsed-time-calculator/RESEARCH.md` §15.
- Work Hours and Time Card appear overlapping; investigate SERP overlap before separate URLs. Date & Time Duration needs intent separation from the current calculator. No new page approved or coded.


### 2026-11-15 — US Work Hours / Time Card SERP review
- Qualitative competitor review found substantial overlap between “work hours calculator” and “time card calculator”. Plan one consolidated US-focused concept/URL, not separate thin pages. Feature gaps and safeguards saved in `tools/elapsed-time-calculator/RESEARCH.md` §16.
- Repository inspection confirms a Work Hours & Shift Calculator page/tracker already exists; no second Time Card URL recommended.

### 2026-11-15 — US Date & Time Duration SERP review
- Existing `time-calculator.html` already supports date-time duration across multiple dates; the guide also explains this mode. Qualitative competitor review (Toggl, Count My Hours, CalculatorSoup, NumUtility, LiveTools and timezone-focused alternatives) found substantial generic intent overlap.
- Decision: no separate generic Date & Time Duration URL. Keep phrase cluster mapped to `/time-calculator.html` and `/elapsed-time-calculator-guide.html`; only consider a future distinct calendar-date/business-hours/timezone feature if demand and scope justify it.
- Detailed source/competitor evidence, feature gaps, metrics limitations and consolidated three-concept architecture saved in `tools/elapsed-time-calculator/RESEARCH.md` §17. No app code, metadata, sitemap or hero changed.


### 2026-11-15 — Expanded US time/date utility opportunity audit
- Reviewed additional clusters together: Business Hours, Business Days, Date Difference, Decimal Hours, Military Time, Clock-Out, Overtime, Time Zone Duration, Work Hours/Time Card/Timesheet and Date + Time Duration.
- Confirmed existing repository destinations for Work Hours, Date Difference, Business Days and Elapsed/Date-Time Duration; no duplicate URLs recommended.
- New candidates held for quantitative US validation: Business Hours, Decimal Hours Converter and Military Time Converter. Clock-Out should first be tested as a mode within Work Hours. Overtime and Time Zone Duration remain out of scope until the required legal/timezone logic exists.
- Full evidence: tools/elapsed-time-calculator/RESEARCH.md §18 and tools/work-hours-calculator/RESEARCH.md §5.


### 2026-11-15 — Consolidated US-first research batch saved
- Master dossier: [SEO-OPPORTUNITY-RESEARCH-US-2026-11-15.md](SEO-OPPORTUNITY-RESEARCH-US-2026-11-15.md).
- Consolidates US keyword estimates, market/country screen, existing page source audit, competitor review, product safeguards and Go/Hold/No-Go decisions across elapsed time, Work Hours/Time Card, Business Hours, Decimal Hours, Military Time, Clock-Out, Overtime, Business Days, Date Duration and Time Zones.
- Ahrefs Keywords Explorer returned “Insufficient plan”; missing metrics remain N/A. KWS Trends and competitor-published estimates are explicitly caveated.
- No app code, page metadata, sitemap, URL or protected hero was changed.
- Next: finish source audit of date pages, then prioritize Work Hours QA and candidate keyword validation when a usable provider is available.


### 2026-11-15 — Work Hours QA resumed
- Focused source/logic audit recorded in `tools/work-hours-calculator/QA-TEST-LOG.md`: arithmetic paths, overnight rollover, date/week grouping, threshold estimate, earnings caveat, CSV escaping and opt-in localStorage/clear/reset reviewed.
- Source review only; WH-001–WH-010 browser/runtime tests remain NOT RUN. No app code changed. Next: execute runtime tests in a real browser, then desktop/mobile/accessibility and release verification.


### 2026-11-15 — Work Hours input-validation hardening
- Fixed impossible ISO calendar dates being normalized by JavaScript Date and prevented an empty/out-of-range daily-threshold field from producing misleading overtime-above-threshold totals.
- Commits: `56486dc6d83792b97f44d1edcbe8c8409577ff92`, `c15ecec44313503db91fb40f295dc127bd7a7565`.
- Source snippets re-fetched and inspected; no browser/runtime test or deployment verification claimed. WH-001–WH-010 remain NOT RUN.


### 2026-11-15 — Service-worker cache coverage corrected
- APK workflow #682 exposed two missing precache entries: `elapsed-time-calculator-guide.html` and `work-hours-calculator.html`. Both were added to `sw.js`; cache version advanced to v310.
- Root HTML/service-worker source parity now reports zero missing entries across 112 tool pages. Commit `e8a0beab9cb70643fa612230956cc106474a71f1`.
- APK #683 and Pages #2625 queued; final build/deployment status pending.


### 2026-11-15 — Add/Subtract Date calculator implementation
- Added functional browser-local calculator to existing `add-subtract-date-calculator.html`; kept same canonical URL and preserved hero. CTA now points to calculator section.
- Research and QA dossier: `project-notes/tools/add-subtract-date-calculator/`.
- Code commits: `c9d8bc99a9273f4dbc7c33b805a7b0de674ac424`, `f6265401f3317f11af61c0013c6f4f1b6abe9518`. Node syntax + arithmetic cases passed; browser QA and latest deployment pending.
- APK workflow #683 completed SUCCESS, including 23 APK package verification, artifact upload and release publication. Release: https://github.com/barsulkhan/InfoJano/releases/tag/infojano-tool-apps-v1.1.1


### 2026-11-15 — Date offset page deployed
- Pages workflow #2642 completed SUCCESS for commit `6810fdf2dd02d6bdef535b6def92673d2555d1b9`. Direct live browser rendering could not be independently fetched; interaction QA remains pending.
- APK workflow #685 passed repository validation and continued building; the previously published release has 23 APK assets.


### 2026-11-17 — USA + India SEO competitor research saved
- Master dossier: [SEO-OPPORTUNITY-RESEARCH-US-INDIA-2026-11-17.md](SEO-OPPORTUNITY-RESEARCH-US-INDIA-2026-11-17.md).
- Covers India UPI QR, Normal QR vs Social QR boundaries, India image-resizer/exam-photo competitors, USA percentage/discount calculators, current InfoJano source promises, proposed metadata, action priorities and measurement plan.
- GSC request for last_28d returned only Nov 13–15, 2026 rows (184 query/page/country/device records); clearly treated as a limited sample, not a full 28-day report. Ahrefs volume/KD metrics and individual URL Inspection status are not claimed.
- Competitor pages were reviewed as public claims/content; no full controlled hands-on testing of every competitor. No code, metadata, sitemap, homepage, shared files or deployment changed.


### 2026-12-03 — InfoJano Homepage Redesign
- Experimental redesign implemented only on `redesign/infojano-homepage`; original `main` remains unchanged.
- Safety branches: `backup/original-homepage` and `redesign/infojano-homepage`, both created from `9b754f590cbad29030ecf9f952e63a11a167981a`.
- Commit: `15d8fe4e11d2312f0b266ed775877bf38f9e139c` — homepage visual layer and featured cards added while retaining all 26 existing tool cards and existing search/navigation hooks.
- Static source assertions: 26 tool cards retained; required anchors present; no duplicate IDs detected. Browser QA, full automated tests and deployment preview are pending.
- Tracker: `project-notes/tools/homepage-redesign/README.md`.
- Next: diff review, source/CI checks, visual preview; draft PR #412 open and unmerged; do not merge or deploy until owner approves.


### 2026-12-03 — Photo Print Studio research and setup
- User approved starting the Photo Print Studio scope after the exact new/integration paths were listed.
- Created branch `feat/photo-print-studio` from `fc69d7348e5735f0f17e18bc31f484f257e31ab7`.
- Research dossier: `tools/photo-print-studio/RESEARCH.md`; work tracker: `tools/photo-print-studio/README.md`; QA plan: `tools/photo-print-studio/QA-TEST-LOG.md`.
- Research decision: GO for a local-first photo editor/layout/export MVP; QR upload is Phase 2 pending secure backend/retention design.
- Ahrefs keyword metrics unavailable due plan restriction; volume/KD/CPC/traffic potential recorded N/A. Exact Studiozly domain not independently confirmed; supplied video used as visible workflow evidence.
- No application code, homepage, service worker or sitemap changes made in this session yet. Protected Studio workflows remain untouched.
- Next: implement approved standalone MVP files, then make the narrowly scoped homepage tool-grid, service-worker and sitemap additions; test before PR. Merge/deploy require separate approval.


### 2026-12-03 — Photo Print Studio source checks and draft PR
- JavaScript syntax parser, HTML/JS ID references, sitemap and service-worker asset parity, and homepage tool-card assertions passed.
- Draft PR #416 opened; no matching browser CI run returned for the current head. Browser/physical printer QA remains pending; not merged or deployed.


### 2026-12-04 — CI follow-up
- Fixed shared header/footer loader omission identified by PR CI.
- Global footer QA passes on latest head (run 47176184370).
- Tool APK workflow icon/manifest/APK matrix validation passed; APK packaging still running at last status.
- Real browser, print-output and physical-device QA remain pending; PR remains draft and unmerged.


### 2026-12-15 — PDF Digital Signature Validator planning
- Created a dedicated tracker, research dossier and QA evidence log on `planning/pdf-signature-validator`.
- Reviewed repository rules and backend conventions; researched CCA IOG v4.1 listing, active/historic RCAI roots, issuer-chain FAQ, CRL/OCSP services, pyHanko validation capabilities and visible competitors.
- Decision: conditional GO for India CCA-first MVP; separate secure API container, ephemeral-only PDF processing. No application code, homepage, shared navigation, calculators, protected workflows, Cloudflare or production settings changed.
- Quantitative keyword metrics, clause-to-test matrix and IOG version-history reconciliation remain pending; no search volume/CPC numbers invented.
