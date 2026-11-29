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
