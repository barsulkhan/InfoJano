# InfoJano Photo Print Studio — Work Tracker

Last updated: 2026-12-04
Tool page: https://infojano.com/photo-print-studio.html (planned)
Overall status: AI background removal preview under validation; desktop/mobile browser UI CI passed, real-model inference smoke test added; physical printer QA remains pending

## User-approved scope and constraints
- User said “Kaj suru koro” after the exact proposed scope was listed; treated as approval for those paths only.
- Approved: photo-print-studio.html, photo-print-studio.js, photo-print-studio.css, app-icons/photo-print-studio.svg, sw.js, sitemap.xml, index.html, and project-notes/tools/photo-print-studio/.
- index.html may receive only one new tool card inside the existing tool grid. Do not change homepage hero, header, navigation, grid layout or other existing copy.
- Do not edit ID Card Print Studio, its hero/header, Voter ID crop workflow/85 × 55 mm/300 DPI, Digital Ration Card dimensions/crop/PDF quality, Aadhaar/Ayushman workflows, or existing Studio two-column layout.
- No payments, login, persistent cloud image storage, WhatsApp scraping, automatic silent print, desktop print agent or QR upload backend in this MVP. QR phone upload is Phase 2 and requires a separate security/retention design.
- Do not copy third-party code, assets, logos, brand identity or proprietary text. Reproduce the user-visible workflow pattern with original InfoJano implementation.

## Feature cards

### Completed
- [x] [CARD-001] Research and competitor analysis — RESEARCH.md; qualitative review and Go decision; quantitative metrics explicitly N/A where unavailable.

### In progress
- [x] [CARD-002] Local-first photo job editor and print layout — standalone UI, multi-photo/job labels, per-photo copy counts, 35×45 mm/2×2 in/custom sizes, 4×6/5×7/A4/custom paper, crop/zoom/rotate/brightness/contrast, auto-layout/manual drag, cut guides, 300 DPI JPG metadata and physical-size PDF; source created on approved files. Functional/browser/physical-print QA not yet run.

### Backlog
- [ ] [CARD-003] QR phone upload — Phase 2; one-time pairing token, HTTPS, file-size limits, malware-safe file handling, short retention, explicit clear/delete, shop isolation and security review required.
- [ ] [CARD-004] Reopen/reprint history — session-only initially; persistent storage only after privacy and explicit design approval.
- [ ] [CARD-005] Real printer/physical output QA — Chrome/Edge, 100% actual size, paper size and driver validation; requires physical printer testing.

### Blocked
- None currently. Quantitative SEO metrics are unavailable due to Ahrefs plan restriction; not a coding blocker.

## Bugs and follow-ups
- 2026-12-04 — Custom photo width/height inputs called the editor sync routine on every keystroke, resetting the field before multi-digit values such as 29 × 36 mm could be entered. Changed to update the model without re-rendering the focused inputs; added a live dimension readout and 1–500 mm range with 0.1 mm steps.
- 2026-12-04 — Added a manual on-device background eraser with adjustable brush, restore brush and reset. Erased areas remain transparent in the composition and appear white on the print sheet. This is not AI one-click subject segmentation.
- 2026-12-03 — Exact Studiozly public URL/domain not independently confirmed from supplied video; treat visible video as the workflow reference only.
- 2026-12-03 — Ahrefs keyword request returned insufficient plan; volume/KD/CPC/traffic potential left N/A.

## QA and release checklist
- [x] Source/syntax checks: JavaScript parse PASS; HTML/JS ID reference check PASS; sitemap/service-worker/homepage card parity PASS
- [ ] Functional tests:
- [ ] Mobile browser QA:
- [ ] Desktop browser QA:
- [ ] Accessibility:
- [ ] Privacy/network inspection:
- [ ] Physical printer and 100% scale test:
- [ ] GitHub Pages deployment:
- [ ] Merge/deploy (requires separate approval):

## Detailed work log

### 2026-12-03 — Research and project setup
- Requested: Start building a Studiozly-like photo print workflow for InfoJano.
- Inspected: Supplied video reference; project rules; research and work tracking standards; current main branch at fc69d7348e5735f0f17e18bc31f484f257e31ab7; service worker, sitemap and homepage source.
- Changed: Research dossier, README tracker and QA test log created on feat/photo-print-studio. No product code or integration files changed yet.
- Tests and results: Research review complete; no application tests run because implementation has not started.
- PR/commit/workflow: Branch created; draft PR #416 opened; no merge or deployment.
- Issues and resolution: Ahrefs metrics unavailable due plan restriction; recorded N/A. Exact Studiozly site not independently verified; video is used only for visible workflow evidence.
- Still pending: Implement MVP, test browser and print output; QR backend Phase 2.
- Next step: Build standalone HTML/CSS/JS MVP and icon, then integrate only service worker, sitemap and one homepage tool-grid card.
- Protected areas preserved: All existing Studio/ID-card workflows, homepage hero/header/navigation and unrelated pages untouched.
  
## Decisions and handoff
- 2026-12-03 — Research decision GO for local-first MVP. QR upload and cloud job queue deferred until secure backend and retention policy are designed.


### 2026-12-03 — MVP source implementation
- Requested: Build a Studiozly-inspired counter photo-print workflow while keeping the MVP browser-local.
- Inspected: Existing InfoJano image-to-PDF and ID Card Print Studio conventions, jsPDF availability, homepage tool grid, sitemap and service-worker cache structure.
- Changed: Created `photo-print-studio.html`, `photo-print-studio.css`, `photo-print-studio.js`, and `app-icons/photo-print-studio.svg`; added one Photo Print Studio card inside the existing homepage tool grid; added page/assets to sitemap and service-worker precache (cache v335).
- Tests and results: No browser/runtime test executed yet. Manual source review identified and fixed hidden-control CSS, manual placement handling, JPEG 300 DPI JFIF metadata, and export blocking when any copies overflow the sheet. Syntax check and physical printer test remain pending.
- PR/commit/workflow: Branch `feat/photo-print-studio`; no merge or deployment.
- Issues and resolution: Browser print is through OS/browser dialog; no silent print claim. QR phone upload remains Phase 2.
- Still pending: Runtime test on Chrome/Edge, check exact PDF page dimensions and JPEG DPI metadata, test overflow/manual drag, privacy/network inspection, and physical print ruler check.
- Next step: Create draft PR for review/CI; resolve any findings before requesting merge/deployment approval.
- Protected areas preserved: ID Card Print Studio and all protected ID document workflows unchanged; homepage hero/header/navigation unchanged; only one new tool card added inside existing tool grid.


### 2026-12-03 — Static source checks and draft PR
- Requested: Continue the approved MVP implementation and prepare it for review.
- Inspected: Final branch sources for page, JS, service worker, sitemap and homepage card.
- Changed: No further product code in this check; source-level assertions executed.
- Tests and results: JavaScript parser check PASS; every JS-referenced HTML ID exists; sitemap URL present; all four app assets in service-worker precache; homepage tool card present; homepage hero section still present. No browser automation, PDF runtime, image processing runtime, network privacy or physical print test was run.
- PR/commit/workflow: Draft PR #416 — https://github.com/barsulkhan/InfoJano/pull/416. No CI runs were returned for the current head.
- Issues and resolution: Existing regression workflow does not include this page's paths; no matching browser test was automatically triggered.
- Still pending: Real Chrome/Edge interaction and visual QA; PDF/JPG inspection; physical print measurement; QR intake phase 2.
- Next step: Review draft PR and complete browser QA before any merge/deployment request.
- Protected areas preserved: PR changed only the 11 approved files; no protected Studio workflow or homepage hero/header/navigation change.


### 2026-12-04 — PR CI follow-up
- Inspected GitHub Actions for PR #416. Initial Global footer QA failed because the new page did not load the shared `site-header.js` loader.
- Fixed the page to load `site-header.js` and `ij-analytics-events.js`; marked the legacy page header with the shared `header` class so the global header can replace it.
- Global footer QA rerun on head `0d38717eaa9badc072f38a5945d324a87d252d09`: PASS (run 47176184370).
- Tool APK build run 47176184532: icon/manifest/APK-matrix validation PASS; APK packaging was still in progress at last check.
- Browser interaction/visual QA, PDF runtime inspection, network privacy inspection and physical printer test remain pending. This environment cannot run the page in a local browser because repository download/network access is blocked; no browser test is claimed.
- Merge/deploy remains unauthorized and was not performed.


### 2026-12-04 — Custom size input and background eraser enhancement
- Requested: Allow 29 × 36 mm custom photo size entry and provide a background removal tool.
- Inspected: Main-branch Photo Print Studio HTML/JS/CSS and existing Playwright workflow.
- Changed: Custom width/height inputs no longer re-render the editor on every keystroke; inputs accept 1–500 mm with decimal steps and show a live size readout. Added a manual browser-local erase/restore brush with reset; the mask is applied to preview, JPEG, PDF and print output. Updated service worker cache to v336.
- Tests: Added Playwright cases for 29 × 36 mm entry and background eraser controls. CI run pending. Real printer output not tested.
- Limitation: Background removal is manual brush-based, not automatic AI subject segmentation. Customer photos remain in the browser; no image upload service is used.
- Branch: `fix/photo-print-studio-custom-size-background-eraser`. No merge or deployment performed.


### 2026-12-04 — AI background removal integration (preview branch)
- Added a one-click AI Background Remove control using the browser-only `@bg0/browser` package (BiRefNet segmentation, WebGPU with WASM fallback).
- The model/runtime is loaded on demand from esm.sh; the first run requires internet and downloads/caches model weights. Image inference runs in the browser and the photo is not sent to an inference server.
- Added transparent, white, blue and red background choices, status/progress messaging, and restore-original action. The existing manual eraser remains available for refinements.
- AI cutout is used in the print composition/export pipeline. This is an integration preview and must pass CI including the real-model browser inference smoke test plus manual real-photo checks on supported Android and desktop browsers before merge.
- License review: `@bg0/browser` source package is Apache-2.0. BG0 third-party notices identify both downloaded BiRefNet ONNX variants as MIT-licensed. The BiRefNet-lite model card explicitly permits commercial use and redistribution with the MIT copyright notice (ZhengPeng and Studio Ludens). No model weights are bundled or redistributed by InfoJano; the browser fetches the pinned model at first use. References: https://github.com/opencoredev/bg0/blob/main/THIRD_PARTY_NOTICES.md and https://huggingface.co/studioludens/birefnet-lite-512. Keep the required model notices in release documentation if weights are ever bundled.
