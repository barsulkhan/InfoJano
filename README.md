# InfoJano

InfoJano is a GitHub Pages website published at [https://infojano.com/](https://infojano.com/).

## Project documentation — read this first

- **[Project Handoff & Operations Log](docs/PROJECT_HANDOFF.md)** — the main continuity document: domain/registrar, nameservers, Cloudflare DNS, hosting, redirect rules, troubleshooting history, verification evidence, unknowns, and next steps.
- [PROJECT_RULES.md](PROJECT_RULES.md) — mandatory permissions and protected-workflow rules. Read before making any change.
- [404 / SEO Audit Log](InfoJano_404_Problems_and_Fixes_2026-11-28.md) — detailed historical Search Console findings, crawler results, PRs, and remaining SEO issues.

## Current infrastructure snapshot — 28 November 2026

- Repository: [barsulkhan/InfoJano](https://github.com/barsulkhan/InfoJano), default branch: main.
- Website hosting: GitHub Pages.
- Custom domain: infojano.com; root CNAME file contains infojano.com.
- Domain account / registrar provider visible in the supplied control-panel screenshots: Spaceship.
- Nameservers were changed at Spaceship to Cloudflare-assigned nameservers: ursula.ns.cloudflare.com and marek.ns.cloudflare.com. Latest supplied screenshot showed ONLINE / Cloudflare protection confirmation.
- Cloudflare DNS screenshot showed four GitHub Pages apex A records and the www CNAME proxied; Google site-verification TXT was DNS-only. See the handoff document for the full record list and caveats.

## Current redirect status

A Cloudflare Single Redirect named **InfoJano Tools Page Redirect** was deployed:

- Match: URI Path equals /tools.html
- Destination: https://infojano.com/index.html#toolGrid
- Status: 301 Permanent Redirect
- Preserve query string: Off
- Rule validation passed.
- User's mobile-browser screenshot showed the old URL opening infojano.com/index.html with the Popular Tools grid visible. Raw HTTP 301 response headers have not yet been independently checked.

## Purchase-history limitation

Spaceship is confirmed as the current registrar/domain account provider from the screenshots. The original purchase date, order/invoice details, and payment method have not been verified; do not guess. If needed, inspect Spaceship's order/invoice history rather than asking the user to repeat information unnecessarily.

## Change-control rule

Do not modify website code, assets, configuration, protected workflows, DNS, nameservers, redirects, SSL, or deployment without the owner's explicit, specific approval. Documentation updates are permitted when explicitly requested. Record every completed task, the problem and fix, verification evidence, unresolved questions, and next steps in [docs/PROJECT_HANDOFF.md](docs/PROJECT_HANDOFF.md).


- **[404 / SEO Audit Log](InfoJano_404_Problems_and_Fixes_2026-11-28.md)** — detailed historical Search Console findings, crawler results, PRs, and remaining SEO issues.
- **[AdSense Low Value Content Audit](docs/ADSENSE_LOW_VALUE_CONTENT_AUDIT_2026-11-29.md)** — read-only source review, thin/templated content clusters, privacy-disclosure gap, and proposed remediation order.
- **[Google Search & AdSense Research / Change Log](docs/ADSENSE_RESEARCH_AND_CHANGELOG.md)** — official Google guidance reviewed, decisions made, changed files, validation evidence, rollback steps and remaining work.


## Latest live-site verification — 29 November 2026

- A fresh public homepage text fetch shows **AI Assistant temporarily unavailable**, with the notice that prompts are not currently sent to an AI provider.
- This matches the paused-AI notice in the current `main/index.html` (blob SHA `ee42363975c01a316cf4253805e07c70e0fb9ee3`). The earlier live/source text mismatch was not reproduced in this check.
- This was a page-text extraction, not a real-browser or deployment-provenance test. See [Project Handoff & Operations Log](docs/PROJECT_HANDOFF.md) for limitations and next verification steps.
- No website code, hosting, DNS, redirect, AdSense, or deployment settings were changed.

## Latest consolidated verification — 29 November 2026

- Fresh 50-page crawl: 50/50 HTTP 200, all indexable and in sitemap; no missing titles or image alt text. Crawl cap left 77 discovered URLs unchecked.
- Source checks: 75 sitemap URLs, HTTPS infojano.com host, correct root CNAME, robots sitemap reference and AdSense seller record. Live delivery of the text files still needs independent HTTP verification.
- Search Console: 10 old-host canonical conflicts persist; homepage/contact/privacy and selected core tools are indexed, while About is unknown and Image Compressor/Resizer are crawled but not indexed.
- Homepage live fetch now matches the paused-AI source notice. Cloudflare /tools.html and www redirect headers, AdSense account/CMP status and Lighthouse scores remain unverified.
- No website or infrastructure settings were changed. See Project Handoff (docs/PROJECT_HANDOFF.md) and AdSense readiness audit (docs/ADSENSE_APPROVAL_READINESS_AUDIT_2026-11-29.md) for details.
