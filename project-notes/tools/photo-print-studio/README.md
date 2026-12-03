# InfoJano Photo Print Studio — Work Tracker

Last updated: 2026-12-03
Tool page: https://infojano.com/photo-print-studio.html (planned)
Overall status: In progress — research gate passed; implementation not yet started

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
- [ ] [CARD-002] Local-first photo job editor and print layout — multiple photos/jobs, independent copy count, crop/rotate/brightness, 35×45 mm and 2×2 in presets, 4×6/5×7/A4/custom paper, auto-layout/manual placement, cut lines, 300 DPI PDF/JPG. Implementation not started; next create UI and layout engine on approved files only.

### Backlog
- [ ] [CARD-003] QR phone upload — Phase 2; one-time pairing token, HTTPS, file-size limits, malware-safe file handling, short retention, explicit clear/delete, shop isolation and security review required.
- [ ] [CARD-004] Reopen/reprint history — session-only initially; persistent storage only after privacy and explicit design approval.
- [ ] [CARD-005] Real printer/physical output QA — Chrome/Edge, 100% actual size, paper size and driver validation; requires physical printer testing.

### Blocked
- None currently. Quantitative SEO metrics are unavailable due to Ahrefs plan restriction; not a coding blocker.

## Bugs and follow-ups
- 2026-12-03 — Exact Studiozly public URL/domain not independently confirmed from supplied video; treat visible video as the workflow reference only.
- 2026-12-03 — Ahrefs keyword request returned insufficient plan; volume/KD/CPC/traffic potential left N/A.

## QA and release checklist
- [ ] Source/syntax checks:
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
- PR/commit/workflow: Branch created; no commit or PR yet.
- Issues and resolution: Ahrefs metrics unavailable due plan restriction; recorded N/A. Exact Studiozly site not independently verified; video is used only for visible workflow evidence.
- Still pending: Implement MVP, test browser and print output; QR backend Phase 2.
- Next step: Build standalone HTML/CSS/JS MVP and icon, then integrate only service worker, sitemap and one homepage tool-grid card.
- Protected areas preserved: All existing Studio/ID-card workflows, homepage hero/header/navigation and unrelated pages untouched.
  
## Decisions and handoff
- 2026-12-03 — Research decision GO for local-first MVP. QR upload and cloud job queue deferred until secure backend and retention policy are designed.
