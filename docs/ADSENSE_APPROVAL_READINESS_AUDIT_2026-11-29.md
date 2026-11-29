# InfoJano — AdSense Approval Readiness Audit

**Date:** 29 November 2026  
**Repository:** https://github.com/barsulkhan/InfoJano  
**Live site:** https://infojano.com/  
**Scope:** Read-only review of current live homepage, current `main` source files, existing SEO decisions, and current official Google guidance.

> This is a readiness audit, not an AdSense approval guarantee. The owner's AdSense account, Policy Center, site-review status, crawler diagnostics, and Privacy & messaging settings were not accessible in this review.

## 1. Executive recommendation

**Keep the useful core tools available. Do not shut down the main tool pages to chase approval.**

Google's published readiness guidance emphasizes original, relevant, useful content and clear navigation. Its rejection guidance lists insufficient content, content quality, policy violations, navigation issues, traffic sources, and unsupported language as possible issue categories. It does not prescribe a universal word count.

InfoJano has already taken a reversible step by applying `noindex,follow` to 33 similar satellite pages while retaining their files and direct visitor access. Keep that decision in place for now. Keep the main English Number-to-Words and Percentage hubs, the distinct specialist calculators, and the other genuinely useful tools available. Do not remove them from the visitor experience merely because they are tools.

## 2. Official Google guidance checked

1. **AdSense site readiness** — https://support.google.com/adsense/answer/7299563?hl=en  
   Google asks whether pages are unique, interesting, relevant, and easy to navigate. It recommends original contributions and a useful visitor experience. No fixed word-count target is stated.
2. **Common approval/content issues** — https://support.google.com/adsense/answer/81904?hl=en  
   Google identifies insufficient content, content quality, policy compliance, navigation, traffic sources, and unsupported language as possible issues. It warns against auto-generated pages or pages with little/no original content.
3. **Publisher policies** — https://support.google.com/publisherpolicies/answer/48182?hl=en  
   Site behavior must be navigable and non-deceptive; ads must not be placed on non-content pages or in ways that confuse users with navigation or controls.
4. **Consent requirements** — https://support.google.com/adsense/answer/13554116?hl=en and https://support.google.com/adsense/answer/7670013?hl=en  
   For personalized ads to users in the EEA, UK, and Switzerland, Google requires a Google-certified CMP integrated with the IAB TCF. The owner's actual Privacy & messaging configuration must be checked in AdSense; source code alone cannot establish compliance.

## 3. Current live-site observations

A live page fetch of https://infojano.com/ on 29 Nov 2026 returned:
- Homepage title: “InfoJano – Free Online Tools & Calculators”.
- 24 Popular Tools are described in the page content.
- A separate “Explore All Tools” directory is present.
- Seven practical guide topics are visible in the extracted page content: age, EMI, BMI, percentage, discount, QR code, and unit conversion.
- About InfoJano explains the platform and browser-based tools.
- The extracted live page still exposes an AI Assistant button, model selector, and prompt input.

**Important deployment mismatch:** the current GitHub `main` version of `index.html` instead contains a paused-AI notice saying the assistant is unavailable and that the page does not currently send prompts to an AI provider. The live extraction and repository source therefore do not match. This is a high-priority deployment/verification issue. Do not assume the old live prompt form is sending data, but do not leave an active-looking prompt UI exposed while the feature is paused. Verify the latest Pages deployment and re-fetch the live page before requesting AdSense review.

The live page extraction also includes the text “No matching tool found”; the source places this in an element with the `hide` class. A text-only crawler can expose hidden DOM text, so this is **not** evidence that visitors actually see the message. Confirm in a real browser before changing it.

## 4. Current repository source observations

- `index.html` declares `index,follow` and a canonical URL of `https://infojano.com/`.
- `privacy-policy.html` has 12 substantive sections covering information processed, cookies/local storage, advertising, third-party services, tool inputs, contact requests, retention, security, children's privacy, privacy rights, updates, and contact.
- The privacy policy transparently says that retention practices for hosting and external providers have not all been confirmed. Keep this accurate; do not invent retention periods.
- `contact.html` exists and gives a contact/support route.
- `ads.txt` contains: `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`.
- `robots.txt` allows crawling and points to `https://infojano.com/sitemap.xml`.
- `sitemap.xml` includes the principal tool pages and omits the previously paused satellite pages.
- `site-footer.js` injects the AdSense script and creates a “Privacy and cookie settings” link using Google's `CONSENT_API_READY` / `showRevocationMessage()` interface. This source inspection does **not** prove that the AdSense account's CMP is correctly configured, that a consent message appears in each relevant region, or that consent signals are passed correctly.

## 5. Priority actions

### P0 — before another AdSense review request

1. **Resolve the live/source mismatch.** Check the newest GitHub Pages deployment run, then verify the live homepage shows the paused AI notice rather than an active-looking prompt form. Do not reconnect the AI feature until its provider, endpoint, data handling, and privacy disclosures are verified.
2. **Check the AdSense account itself.** In AdSense > Sites and Policy Center, record the exact site status and any specific issue/rejection wording. Confirm that Google recognizes the `ads.txt` entry as authorized. These account-side facts cannot be inferred from repository files.
3. **Verify consent configuration.** In AdSense Privacy & messaging, verify the appropriate messages and a certified TCF CMP for personalized ads in EEA/UK/Switzerland. Test the user-facing consent and revocation experience. The existing footer link is not proof that the full CMP is working.

### P1 — protect and strengthen the core tool pages

4. Keep the core tools online and accessible. Do not remove the main calculator pages, Image/PDF tools, QR tools, or specialist calculators simply to reduce page count.
5. For each important indexable tool page, ensure it has genuinely useful original help: what the tool does, what inputs mean, step-by-step use, a worked example, formula/logic where relevant, result interpretation, and limitations/edge cases. Avoid boilerplate paragraphs repeated across dozens of pages.
6. Test that each tool's main action works, outputs are understandable, mobile layouts are usable, and errors/empty inputs are handled. Tool usefulness is part of the content experience; do not add filler text just to increase word count.
7. Review ads only after account approval and ensure ads are clearly distinguishable from tool controls, navigation, copy/download buttons, and results.

### P2 — keep the search footprint focused

8. Keep the 33 previously identified near-duplicate satellite pages as `noindex,follow` for now; retain their content and direct visitor access.
9. Keep genuinely distinct pages/functions separate (for example reverse word-to-number, Bengali/Hindi support, fraction conversion, and specialist GST/discount tools) rather than deleting unique functionality. Reconsider indexation only after a distinct user value and runtime behavior are demonstrated.
10. Revisit noindex decisions only after the main hub has been checked for complete functionality and any unique satellite value is documented.

## 6. Change-control and scope

- This audit changed **no website source files, SEO tags, sitemap, DNS, redirect, hosting, or AdSense settings**.
- Hero Banner, Header, and Navigation were not changed.
- No core tool was disabled or removed.
- No browser interaction, numerical regression, regional CMP test, AdSense account check, or production deployment was performed.
- The live/source mismatch is observed from a live page extraction compared with current GitHub source; it must be resolved with deployment evidence, not assumed fixed.
- Any tracked website-file change must follow `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md`: name the exact file, describe the effect, and obtain specific owner approval first.

## 7. Suggested next approved code batch

The safest first code/deployment batch is narrowly limited to **verifying and publishing the already-paused AI state in `index.html`**, without changing the Hero Banner, Header, Navigation, or any calculator behavior. If the current live site is stale only because the Pages deployment did not complete, a source edit may not be needed; fix/verify the deployment path first.

After that, a separate page-by-page core-tool content and functional audit should identify only specific pages that genuinely need improvement. No bulk shutdown of the main tools is recommended.

## 8. Conclusion

The strongest path is not “fewer tools at any cost.” It is a focused, trustworthy site: useful core tools remain available; repetitive satellite URLs stay out of search temporarily; paused/unverified features are not presented as active; privacy/consent behavior is verified; and every important tool page provides clear, original help. Google alone decides approval, so no one can promise a particular review outcome.

## 9. Fresh verification — 29 November 2026

A new 50-page same-origin crawl completed on 29 Nov 2026 (audit ID: 2f3b411f-79dc-4340-9c53-c3189872fd97). This supplements the earlier 29 Nov source review and the 28 Nov crawl.

### Fresh crawl results
- 50/50 crawled pages returned HTTP 200 to the audit crawler.
- All 50 were reported indexable and present in the sitemap.
- No missing titles, no missing image alt text, and no crawl-reported broken links, duplicate metadata, canonical conflicts, or thin-content issues appeared in this crawl's issue list.
- Two pages had only one internal link in the crawled snapshot: currency-converter.html and url-toolkit.html. This is a navigation/discovery opportunity, not a confirmed defect.
- url-toolkit.html had a 230 ms response in this crawl; the remaining observed pages were below that value.
- The only issue was the 50-page crawl cap: 77 discovered URLs were not crawled. The sitemap itself contains 75 URLs, so this crawl is not a full-site audit.
- The earlier audit flagged the Image Resizer title as 65 characters and description as 161 characters. The fresh crawl now sees the shorter title “Free Image Resizer | JPG, PNG & WebP – InfoJano”; the old title-length warning no longer appears. The current description also appears within the audit's 160-character ceiling.

### Repository-published technical files (source check)
- ads.txt contains the publisher record google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0.
- robots.txt allows all user agents and points to https://infojano.com/sitemap.xml.
- sitemap.xml contains 75 <loc> entries, all using the HTTPS infojano.com host; the old GitHub Pages host is not present.
- Root CNAME contains infojano.com.
- These are repository-source checks. Direct live fetches of /ads.txt, /robots.txt, and /sitemap.xml were not available through the page reader in this session, so public HTTP delivery of those files remains unverified.

### Homepage and domain checks
- Fresh live homepage fetch succeeded and returned the current InfoJano homepage, including 24 Popular Tools, the guides, and the notice “AI Assistant temporarily unavailable”.
- Current main/index.html contains the same paused-AI notice and says prompts are not currently sent to an AI provider. The earlier live/source text mismatch was not reproduced.
- The extracted homepage text includes “No matching tool found”; current source puts that message inside the hidden #noResults.card.hide element. Text extraction does not prove that it is visible to visitors; confirm in a real browser before changing it.
- Direct page-reader requests for www.infojano.com and /tools.html were inaccessible. No HTTP status, Location header, redirect chain, or final URL is claimed from those failed fetches.
- The handoff's earlier evidence remains: Cloudflare dashboard showed the 301 rule deployed and the user's mobile screenshot landed on the homepage with Popular Tools visible. Raw HTTP 301 headers and current rule status still need a fresh Cloudflare/browser check.

### Search Console recheck
- OpenSEO still reads the selected verified property sc-domain:infojano.com; the two separate GitHub Pages properties remain unselected.
- Ten previously affected URLs were inspected again. All ten still report “Duplicate, Google chose different canonical than user”; Google continues choosing the corresponding https://barsulkhan.github.io/InfoJano/... URL instead of the declared https://infojano.com/... URL. Fetch is successful and robots/indexing are allowed. This is an unresolved host-canonical consolidation issue, not a robots block.
- Ten core URLs were also inspected: homepage, contact, privacy policy, Portuguese discount, percentage, number-to-words and QR Maker are submitted/indexed with the infojano.com canonical; About is “URL is unknown to Google”; Image Compressor and Image Resizer are “Crawled — currently not indexed”.
- Final GSC daily data currently available through 26 Nov shows impressions falling from 1,147 on 18 Nov to 832 on 20 Nov, 396 on 22 Nov, 200 on 24 Nov, 3 on 25 Nov and 0 on 26 Nov. Average position also worsened sharply after 19 Nov. The last ~3 days can be incomplete, and the final daily rows end on 26 Nov; do not infer a permanent traffic loss or a confirmed cause from this alone.
- In the same 28-day country report, Brazil had 3,796 impressions and 1 click; India had 1,070 impressions and 5 clicks. Brazil remains the dominant impression source in the reported rows but CTR is extremely low. The earlier PT-BR visibility decline remains a priority for investigation; no cause is established.

### AdSense / performance limitations
- Source-level ads.txt, robots, sitemap, canonical and privacy-policy checks are encouraging but do not establish AdSense approval.
- The owner's AdSense Sites status, Policy Center, ads.txt authorization state, Privacy & messaging CMP configuration and regional consent/revocation behavior remain inaccessible in this review.
- Lighthouse did not produce scores: the existing Lighthouse attempt returned INSUFFICIENT_CREDITS. No performance, accessibility, best-practices, SEO score or Core Web Vitals claim is made.

### Change-control
- No HTML, CSS, JavaScript, assets, sitemap, robots, ads.txt, DNS, Cloudflare redirect, hosting, AdSense, or deployment settings were changed.
- Only project documentation was updated in this session. No production deploy, indexing request, or AdSense review request was made.

### Remaining actions requiring owner/dashboard access or explicit approval
1. In Cloudflare, confirm zone status, current DNS/proxy records and the enabled InfoJano Tools Page Redirect rule; then run a real HTTP-header test for /tools.html, www, HTTPS and a random missing path.
2. In AdSense, read the exact Sites/Policy Center status, confirm ads.txt is authorized, and inspect Privacy & messaging/CMP configuration and consent/revocation behavior.
3. Resolve the Google-selected GitHub Pages canonicals only after inspecting both host properties and the actual redirect/canonical signals. Any code, DNS, redirect, hosting or configuration change requires separate explicit owner approval under PROJECT_RULES.md.
4. Run a broader crawl in batches or a higher page budget to cover the 77 discovered-but-uncrawled URLs; the current crawl is not exhaustive.
5. Run Lighthouse only when credits are available; the failed attempt yielded no metrics.
