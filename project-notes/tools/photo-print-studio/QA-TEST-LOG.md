# Photo Print Studio — QA Test Log

Last updated: 2026-12-03
Status: Planned — source implemented; functional and browser tests not yet run

## Test strategy
- Verify photo intake, independent per-photo quantities, crop/rotate, size presets, layout, exact physical page dimensions, export, and memory behavior.
- Use generated/test images only; do not use real customer identity documents in QA.
- Confirm no photo bytes leave the browser in the local-first editor/export MVP.
- Browser print dialog is expected; do not claim silent printing or printer compatibility without device testing.

## Planned test cases

| ID | Area | Test | Expected result | Status | Evidence / notes |
|---|---|---|---|---|---|
| PP-001 | Upload | Add multiple JPG/PNG/WebP photos | All valid images appear as separate photo entries; invalid files show clear errors | Not run | Implementation pending |
| PP-002 | Jobs | Add multiple client/job groups | Jobs remain distinct; no cross-job mix-up | Not run | Implementation pending |
| PP-003 | Copies | Set different quantities per photo | Sheet layout reflects each individual quantity | Not run | Implementation pending |
| PP-004 | Crop | Change crop/zoom/position | Preview and export show same crop | Not run | Implementation pending |
| PP-005 | Transform | Rotate and adjust brightness/contrast | Preview/export remain consistent | Not run | Implementation pending |
| PP-006 | Photo sizes | 35×45 mm, 2×2 in and custom size | Rendered physical dimensions match configured values | Not run | Must not be presented as universally official sizes |
| PP-007 | Paper | 4×6, 5×7, A4 and custom | Exported page dimensions are exact | Not run | Implementation pending |
| PP-008 | Layout | Auto-arrange and manual placement | No clipping/overlap beyond selected margins; all copies accounted for | Not run | Implementation pending |
| PP-009 | Cut guides | Enable/disable cut marks | Guides are visible and do not overlap photo content | Not run | Implementation pending |
| PP-010 | DPI | Export 300 DPI JPG/PDF | Pixel dimensions and PDF physical page size are consistent | Not run | Formula: pixels = mm / 25.4 × DPI |
| PP-011 | Print scale | Print at 100% / Actual Size | Physical ruler measurement matches intended dimensions | Not run | Physical printer test required |
| PP-012 | Large batches | 10+ photos / 100+ copies | App remains responsive or reports a safe limit | Not run | Test on lower-spec Windows PC |
| PP-013 | Orientation | EXIF rotated and portrait/landscape images | Orientation displays correctly | Not run | Implementation pending |
| PP-014 | Privacy | Inspect network requests during local editing/export | Original photo bytes are not uploaded | Not run | Browser DevTools required |
| PP-015 | Cleanup | Remove a photo / clear workspace / close tab | Image references and object URLs are released; session content not persisted | Not run | Implementation pending |
| PP-016 | Accessibility | Keyboard-only flow, labels, focus states | Core actions reachable and understandable | Not run | Manual QA pending |
| PP-017 | Responsive | Narrow mobile/tablet and desktop | Editor remains usable; desktop-first layout does not hide controls | Not run | Manual browser QA pending |
| PP-018 | Browser | Current Chrome and Edge | Upload, preview and export work | Not run | Browser QA pending |
| PP-019 | QR phase 2 | Pairing token expiry, shop isolation, upload retention | Unauthorized/expired upload rejected; retention enforced | Deferred | Not part of MVP |
| PP-020 | Regression | ID Card Print Studio and protected workflows | No changes/regressions in protected workflows | Not run | Only after integration; protected source files must remain unchanged |

## Session log

### 2026-12-03 — QA plan created
- Scope: local-first photo print editor MVP.
- Implementation status: not started.
- Tests run: none.
- Result: QA cases defined; all tests remain Not run.
- Next: execute PP-001 through PP-018 after implementation; PP-011 requires a real printer.


### 2026-12-03 — Source implementation review
- Implemented local browser image loading, per-photo copy counts and photo-size settings, sheet sizing, layout preview, crop/zoom/rotation/brightness/contrast, manual drag positioning, cut guides, JPG/PDF export and browser print dialog.
- Added an export guard: if any requested copies do not fit, export/print actions remain disabled and the summary explains the overflow.
- Added 300 DPI JFIF density values to exported JPEG; PDF page dimensions are set in millimetres.
- Source inspection only. Automated syntax, functional, browser, privacy/network and physical printer tests remain NOT RUN.


### 2026-12-03 — Static source checks
- JavaScript parse using V8 Function parser: PASS.
- JavaScript DOM ID references compared with page HTML IDs: PASS (no missing IDs).
- Sitemap entry: PASS.
- Service-worker precache entries for page/CSS/JS/icon: PASS.
- Homepage tool-grid card presence: PASS.
- No browser, PDF generation, physical printer, or network privacy test run. These remain pending.
- Draft PR #416 opened for review; no merge/deployment.


### 2026-12-04 — Shared footer CI fix
- Initial PR CI failure: Global footer QA reported `photo-print-studio.html: missing shared header/footer loader`.
- Fix: include `site-header.js` and `ij-analytics-events.js`; use the shared legacy-header class to prevent duplicate page headers.
- Re-run: Global footer QA PASS — GitHub Actions run 47176184370 on head `0d38717eaa9badc072f38a5945d324a87d252d09`.
- APK workflow: icon/manifest/APK matrix validation PASS; packaging job in progress at last check (run 47176184532).
- No real browser interaction, PDF generation, image pixel rendering, print scale, or physical printer QA executed. Do not mark PP-001–PP-018 as passed on this basis.
