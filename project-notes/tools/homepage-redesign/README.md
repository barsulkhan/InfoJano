# InfoJano Homepage Redesign — Work Tracker

Last updated: 2026-12-03
Page: https://infojano.com/
Overall status: In progress — experimental implementation committed to a separate preview branch; not merged or deployed.

## User-approved scope and constraints
- Owner explicitly approved testing a new homepage visual design based on the supplied 3-page “InfoJano Homepage Design.pdf” and the generated visual concept.
- Preserve the existing homepage and all working tool functionality.
- Keep the original `main` branch untouched. Use a backup branch and a separate redesign branch so the owner can reject the experiment and return to the original.
- No production deployment, merge to `main`, or rollback of `main` is authorized by this experiment.
- Preserve all existing tool destinations, search/filter JavaScript, tool panel, guides, About content, privacy notice, footer script, and SEO link list.
- Existing repository contains 26 popular-tool cards (not 24); all 26 were retained. The experimental page reflects 26 in its count label rather than silently removing tools to match the older PDF count.
- The PDF’s sample popular cards were represented using existing real InfoJano destinations: Image Resizer, QR Code Generator and ID Card Print Studio.

## Branches and safety
- Original source commit: `9b754f590cbad29030ecf9f952e63a11a167981a`
- Backup branch: `backup/original-homepage` (created at the original source commit)
- Experimental branch: `redesign/infojano-homepage` (created at the same source commit)
- Experimental implementation commit: `15d8fe4e11d2312f0b266ed775877bf38f9e139c`
- Original homepage file blob before edit: `c584e118bf96f14371cb12bd4d49f0568eca260f`
- Original `main` was not edited.

## Feature cards
### Completed
- [x] [CARD-001] Create safety branches before editing — both branches created from the current source commit.
- [x] [CARD-002] Add experimental homepage visual layer — updated hero composition, decorative tool preview cards, three featured links, pastel blue/lavender styling and responsive layouts.
- [x] [CARD-003] Preserve current homepage functionality and content — all 26 existing popular-tool cards, IDs/anchors, tool search/filter hooks, tool panel, guides, About section, SEO tool links, paused-AI notice and footer script retained in the source.
### In progress
- [x] [CARD-004] Run static source assertions and review branch comparison — 26 tool cards retained; required anchors present; duplicate ID check clear; compare against main shows only index.html and three tracking documents changed.
- [ ] [CARD-005] GitHub Actions check — Global footer QA run #561 succeeded (run ID 47057024272; shared footer/privacy entry-point validation passed). Build InfoJano Tool APKs run #1248 (run ID 47057024224) is still in progress; its completion is not yet confirmed. Neither workflow is a rendered homepage preview. Full HTML/CSS validation and browser QA remain pending.
- [x] [CARD-006] Open draft PR #412 for review — https://github.com/barsulkhan/InfoJano/pull/412. It is open, draft and unmerged; wait for owner review before merge/deploy.
### Backlog
- [ ] [CARD-007] If owner likes the experiment, open/approve merge to main only after final review.
- [ ] [CARD-008] If owner dislikes it, close the PR and leave main unchanged; the backup branch remains available.

## Detailed work log
### 2026-12-03 — Experimental homepage redesign started and draft PR opened
- Requested: Preserve the current homepage first, then apply the new design for evaluation, with a way to return to the original.
- Inspected: `index.html`, `PROJECT_RULES.md`, `docs/PROJECT_HANDOFF.md`, `docs/APPROVED_SITE_BASELINE.md`, `project-notes/NEW-CHAT-HANDOFF.md`, `project-notes/TOOL-WORK-TRACKING-STANDARD.md`, and `project-notes/TOOL-INDEX.md`.
- Changed: Only `index.html` on `redesign/infojano-homepage`; added a branch-only CSS layer and featured cards, replaced hero artwork with illustrative previews. Existing tool scripts and page sections were not rewritten.
- Tests and results: Static checks passed: 26 original popular-tool cards retained; required anchors present; no duplicate IDs; style/script opening and closing tags balanced; experimental CSS braces balanced; featured links resolve to existing image-resizer.html, qr-choice.html and id-card-print-studio.html. Global footer QA run #561 passed; APK build run #1248 was in progress at the last check. These checks do not establish browser visual QA or deployment. Full browser interactions, mobile/desktop visual QA and production deployment have not yet been run.
- Implementation commit: `15d8fe4e11d2312f0b266ed775877bf38f9e139c`; tracking commits follow on the same branch. Draft PR #412: https://github.com/barsulkhan/InfoJano/pull/412.
- Still pending: rendered preview/browser QA, completion of APK build run #1248, and owner decision. Global footer QA run #561 passed.
- Next step: Provide the PR review link; obtain a rendered preview/browser QA path if available. Wait for owner feedback; no merge or production deployment.
- Protected areas preserved: all non-homepage tool pages and their logic, ID Card Print Studio internals, shared header/footer scripts, DNS/hosting/deployment settings, and `main`.

## Rollback / reject procedure
- Do not reset or force-update main.
- To reject: close the experimental PR (if created) and continue using `main`; the original homepage remains unchanged.
- The original snapshot is also retained at `backup/original-homepage`.
- If the redesign is approved later, merge only the reviewed PR after explicit owner approval.
