# InfoJano — Google Search & AdSense Research / Change Log

**Last updated:** 29 November 2026  
**Repository:** https://github.com/barsulkhan/InfoJano  
**Live site:** https://infojano.com/  
**Work branch:** `fix/adsense-content-quality-nov-2026`  
**Related pull request:** https://github.com/barsulkhan/InfoJano/pull/391

> এই নথি InfoJano-র Google Search ও AdSense-সংক্রান্ত গবেষণা, সিদ্ধান্ত, পরিবর্তন এবং যাচাইয়ের ধারাবাহিক রেকর্ড। প্রতিটি পরবর্তী কাজের পরে এখানে তারিখসহ নতুন entry যোগ করতে হবে। কোনো পরিবর্তন production-এ live হয়েছে—এমন দাবি করা যাবে না, যতক্ষণ deployment যাচাই না হয়।

## 1. স্থায়ী কাজের নিয়ম

1. সমস্যা শনাক্ত হলে পরিবর্তনের আগে Google-এর প্রাসঙ্গিক official documentation পড়তে হবে। প্রধান উৎস: Google Search Central, Google AdSense Help এবং Google Publisher Policies।
2. Google-এর নীতি/নির্দেশনা, বর্তমান source code, user impact এবং rollback path মিলিয়ে সিদ্ধান্ত নিতে হবে। কোনো অনুমানকে Google-এর নিশ্চিত rejection reason বলা যাবে না।
3. কাজের আগে সংশ্লিষ্ট ফাইল, বর্তমান SHA/commit এবং protected area যাচাই করতে হবে।
4. প্রতিটি কাজের পরে এই নথি ও `docs/PROJECT_HANDOFF.md` আপডেট করতে হবে; প্রয়োজনমতো আলাদা audit/report-ও রাখতে হবে। প্রতিটি কাজ GitHub-এ commit হবে।
5. প্রতিটি change-এর সঙ্গে modified file list, reason, official guidance, test evidence, limitation এবং rollback path লিখতে হবে।
6. static source check-কে live browser test, Google Search Console result, AdSense review বা production deployment test হিসেবে দেখানো যাবে না।
7. Hero Banner, Header এবং Navigation অপরিবর্তিত রাখতে হবে। ব্যবহারকারী 29 Nov 2026-এ এই সীমা স্পষ্ট করেছেন। অন্য website improvements-এর জন্য একই কথোপকথনে broad approval দিয়েছেন; তবু protected baseline এবং প্রকল্পের অন্য বিশেষভাবে সুরক্ষিত workflow অক্ষত রাখতে হবে।
8. কোনো page remove/delete না করে pause করতে বললে reversible পদ্ধতি ব্যবহার করতে হবে এবং page content/source অক্ষত রাখতে হবে।
9. কাজের শেষে user-কে সহজ বাংলায় কী বদলেছে, কী বাকি, কী live হয়েছে/হয়নি জানাতে হবে।

## 2. Official Google guidance reviewed — 29 Nov 2026

### A. AdSense site readiness

**Source:** Google AdSense Help — “Make sure your site's pages are ready for AdSense”  
https://support.google.com/adsense/answer/7299563?hl=en

প্রাসঙ্গিক নির্দেশনা:
- visitor-এর জন্য unique, original ও relevant content থাকতে হবে;
- পেজে কী বিশেষ/উপকারী আছে তা পরিষ্কার হতে হবে;
- navigation সহজে ব্যবহারযোগ্য ও কার্যকর হতে হবে;
- ভালো user experience নিশ্চিত করতে হবে।

InfoJano-তে প্রয়োগ:
- শুধু শব্দসংখ্যা দেখে কোনো tool page-কে low-value বলা হবে না; tool-এর কার্যকারিতা, ব্যাখ্যা, originality ও ব্যবহারকারীর কাজ সম্পন্ন করার ক্ষমতা একসঙ্গে দেখা হবে।
- Hero, Header, Navigation redesign এই কাজের scope নয়; navigation কার্যকর আছে কি না শুধু পরীক্ষা করা যেতে পারে।

### B. Google Publisher Policies / AdSense Program policies

**Sources:**
- Google Publisher Policies overview: https://support.google.com/adsense/answer/10008391
- AdSense Program policies: https://support.google.com/publisherpolicies/answer/48182?hl=en

প্রাসঙ্গিক নির্দেশনা:
- পেজের সব content এবং user-facing experience policy-র আওতায় পড়ে;
- misleading navigation, fake functionality, disruptive pop-ups/redirects বা non-content pages-এ ad placement ঝুঁকিপূর্ণ;
- traffic source ও ad placement-ও policy-compliant হতে হবে।

InfoJano-তে প্রয়োগ:
- tool button বাস্তবে কাজ করে কি না, user যা আশা করে ফল তা-ই পায় কি না, third-party endpoint ও privacy disclosures যথাযথ কি না—এসব পরীক্ষা করতে হবে।
- এই source review কোনো নির্দিষ্ট AdSense rejection reason নিশ্চিত করে না।

### C. Helpful, reliable, people-first content

**Source:** Google Search Central — “Creating Helpful, Reliable, People-First Content”  
https://developers.google.com/search/docs/fundamentals/creating-helpful-content

প্রাসঙ্গিক নির্দেশনা:
- original information/analysis, completeness, accuracy, expertise/trust ও user satisfaction গুরুত্বপূর্ণ;
- search-engine-first content, mass-produced unoriginal pages, এবং একই প্রশ্নের জন্য অল্প পরিবর্তিত অনেক পেজ warning sign হতে পারে;
- Google কোনো preferred word count নির্ধারণ করে না।

InfoJano-তে প্রয়োগ:
- একই template-এ সামান্য শব্দ বদলে অনেক satellite page রাখার বদলে main English tool page-কে প্রাধান্য দেওয়া হয়েছে; satellite pages আপাতত reversible ভাবে noindex করা হয়েছে।
- ভবিষ্যতে page পুনরায় index করার আগে আলাদা user value, distinct use case, correct calculation, worked examples ও unique explanatory content যাচাই করতে হবে।

### D. Search spam policies — scaled content abuse / keyword stuffing

**Source:** Google Search Central — Spam Policies for Google Web Search  
https://developers.google.com/search/docs/essentials/spam-policies

প্রাসঙ্গিক নির্দেশনা:
- scaled content abuse হলো search ranking manipulate করার উদ্দেশ্যে প্রচুর low-value/unoriginal page তৈরি করা; Google এমন content Search থেকে বাদ দিতে বলে;
- অস্বাভাবিক keyword repetition keyword stuffing হতে পারে;
- মানুষকে যে functionality প্রতিশ্রুতি দেওয়া হয়, বাস্তবে তা না দেওয়া deceptive experience হতে পারে।

InfoJano-তে প্রয়োগ:
- Text Counter-এর অস্বাভাবিক repeated keyword phrase সরানো হয়েছে।
- Number-to-Words ও Percentage satellite page-এর template similarity review করে সাময়িক noindex করা হয়েছে।
- noindex কোনো penalty-removal guarantee নয়; এটি শুধু Search indexing control।

### E. noindex and sitemap behavior

**Sources:**
- Google Search Central — Control the Content You Share on Search: https://developers.google.com/search/docs/crawling-indexing/control-what-you-share
- Google Search Central — Sitemaps overview: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview

প্রাসঙ্গিক নির্দেশনা:
- `noindex` meta tag Google-কে page index না করতে নির্দেশ দেয়; page direct link দিয়ে খোলা যায়;
- sitemap থেকে URL বাদ দিলেই Google indexing বন্ধ হয় না; প্রয়োজন হলে noindex-ও দিতে হয়;
- Google noindex দেখতে page crawl করতে পারে; robots.txt দিয়ে crawl block করলে noindex দেখা নাও যেতে পারে;
- Google recrawl/index update করতে সময় নিতে পারে।

InfoJano-তে প্রয়োগ:
- 33টি satellite page-এ `<meta name="robots" content="noindex,follow">` যোগ করা হয়েছে।
- একই 33টি URL `sitemap.xml` ও `sitemap.txt` থেকে বাদ দেওয়া হয়েছে।
- page source/file মুছে ফেলা হয়নি।
- live deployment, Googlebot recrawl এবং Search Console URL Inspection এখনও করা হয়নি; তাই Google Search থেকে ইতিমধ্যে সরেছে—এমন দাবি করা যাবে না।

## 3. Work log — 29 Nov 2026

### Change set 1 — Number-to-Words / Percentage satellite pages paused

**Problem observed:** আগের source audit-এ sampled Number-to-Words satellite pages-এ প্রায় 141–186 visible words এবং একই রকম template পাওয়া গিয়েছিল। Sampled Percentage pages-এ প্রায় 274–344 visible words ও পুনরাবৃত্ত section structure ছিল। এগুলো সম্ভাব্য thin/near-duplicate concern; Google-এর নিশ্চিত সিদ্ধান্ত নয়।

**Decision:** main English pages `number-to-words.html` এবং `percentage.html` indexable রাখা হয়েছে। 33টি satellite page temporarily noindex করা হয়েছে; delete করা হয়নি।

**Changed files (33):**
- Number-to-Words: `number-to-words-indian.html`, `number-to-words-international.html`, `rupees-in-words.html`, `dollars-in-words.html`, `cheque-amount-in-words.html`, `decimal-number-to-words.html`, `bulk-number-to-words.html`, `words-to-number-converter.html`, `hindi-number-to-words.html`, `bengali-number-to-words.html`, `ordinal-number-converter.html`, `million-billion-converter.html`, `lakh-crore-converter.html`, `number-to-words-uppercase.html`, `number-to-words-for-cheque.html`.
- Percentage: `percentage-pt-br.html`, `percent-of-number-calculator.html`, `what-percent-calculator.html`, `reverse-percentage-calculator.html`, `percentage-increase-calculator.html`, `percentage-decrease-calculator.html`, `percentage-difference-calculator.html`, `increase-decrease-by-percentage-calculator.html`, `original-price-before-discount-calculator.html`, `profit-loss-percentage-calculator.html`, `exam-marks-percentage-calculator.html`, `target-marks-calculator.html`, `percentage-of-percentage-calculator.html`, `repeated-percentage-change-calculator.html`, `successive-percentage-change-calculator.html`, `percentage-to-decimal-converter.html`, `percentage-to-fraction-converter.html`, `remove-gst-from-total-calculator.html`.

**Sitemap files:** `sitemap.xml`, `sitemap.txt` — removed those 33 URLs.

**Validation:** GitHub source was re-fetched; all 33 files verified to contain noindex; both sitemaps verified not to contain the 33 URLs; main English pages verified not to contain noindex.

**Rollback:** restore previous versions of the 33 HTML files and both sitemap files, then request/allow recrawl. Keep the page content available.

### Change set 2 — Text Counter quality and accuracy

**File:** `text-counter.html`

**Changes:**
- Replaced awkward repeated SEO phrase and removed the redundant keyword-targeted paragraph.
- Added clear explanation of words, characters, characters without whitespace, sentences, paragraphs and estimated reading time.
- Added FAQs covering local processing, count differences and reading-time assumptions.
- Character count now uses `Array.from(text).length` (Unicode code points rather than UTF-16 code units).
- No-whitespace count uses the same Unicode code-point approach after whitespace removal.
- Clarified that combined emoji/accented sequences may contain multiple code points.

**Validation:** static source checks confirmed the new FAQ, removal of awkward phrase and Unicode counting expressions. No browser-based test suite was run.

**Rollback:** restore prior `text-counter.html` from Git history.

### Change set 3 — About section and AI Assistant pause

**File:** `index.html`

**About changes:** added concise information about tool categories, browser-side processing caveat, Privacy Policy and Contact links.

**AI Assistant decision:** the previous source sent visitor prompts by POST to `https://deepseek-api.bank8420.workers.dev`. The Worker/provider identity, data retention, logging and onward processing could not be verified from repository source. ChatGPT option was not operational (it only displayed an API-key/proxy notice). The current widget is retained as a paused notice; the previous prompt submission code and external endpoint reference have been removed. The notice says no prompt is currently sent.

**Protected area check:** compared the original `index.html` and branch version. The complete content before the About section is byte-for-byte unchanged; the bottom navigation block is byte-for-byte unchanged. No Hero Banner, Header or Navigation redesign was performed.

**Validation:** static comparison only; no live browser test.

**Rollback:** restore prior `index.html` from Git history. Do not re-enable AI prompts until provider, Worker security, logging, retention, privacy disclosure and user consent are verified.

### Change set 4 — Privacy Policy disclosure

**File:** `privacy-policy.html`

Added disclosure that AI Assistant is paused; described that the previous implementation sent prompts to an external Worker endpoint; clearly stated that historical provider/log-retention practices could not be verified and that current homepage does not send prompts. Updated the policy revision date to 29 Nov 2026.

**Validation:** source text verified. This is not a legal review; confirm actual Worker/provider configuration before restoring the feature.

**Rollback:** restore prior `privacy-policy.html` from Git history.

## 4. Current delivery status

- Work branch: `fix/adsense-content-quality-nov-2026`
- Pull request: https://github.com/barsulkhan/InfoJano/pull/391
- PR status at time of this log: open, not merged; GitHub reported `mergeable: false`.
- Production deployment: not performed / not verified.
- Google Search indexing changes: not yet confirmed by Search Console.
- AdSense approval/review: not performed / no approval guarantee.
- Runtime/browser tests: not performed in this work session.

## 5. Next research and work queue

1. Resolve PR #391 mergeability without force-merging; inspect GitHub conflict details and compare protected baseline before merge.
2. Run browser-level functional checks on main English Number-to-Words and Percentage calculators, Text Counter, currency converter, savings calculator and BMR calculator.
3. Review every indexable page by user intent and unique value; do not use a word-count target.
4. Verify all tool outputs, input validation, error states, mobile layout, keyboard/accessibility basics and external API failure states.
5. Verify Privacy Policy against actual third-party endpoints, analytics, ad services, file processing and retention behavior.
6. Check About, Contact and any operator/editor identity claims for factual accuracy; do not invent credentials or business details.
7. Review ads.txt, consent/privacy messaging and ad placement only against current official Google requirements and actual account configuration; do not fabricate account status.
8. If available, inspect Search Console and AdSense issue/review messages with owner-provided access/evidence. Do not claim account inspection without access.
9. Only re-enable satellite pages after substantive, distinct user value and accurate functionality are demonstrated; then remove noindex and restore sitemap entries.
10. Only restore AI Assistant after verifying its service provider, endpoint ownership, abuse protection, data minimization, retention/logging, privacy disclosures and user notice/consent.

## 6. References

- AdSense site readiness: https://support.google.com/adsense/answer/7299563?hl=en
- Google Publisher Policies overview: https://support.google.com/adsense/answer/10008391
- AdSense Program policies: https://support.google.com/publisherpolicies/answer/48182?hl=en
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Search spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Control the content shared on Search: https://developers.google.com/search/docs/crawling-indexing/control-what-you-share
- Sitemaps overview: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview

### Documentation update — 29 Nov 2026

- Created this research/change log and added a link in `README.md`.
- Appended the policy-led workflow, current PR status and test limitations to `docs/PROJECT_HANDOFF.md`.
- Rechecked branch comparison: branch is 45 commits ahead of `main`, 0 behind; changed-file comparison includes the new research log and README/handoff updates.
- Checked pull request review threads and submitted reviews: none were returned.
- Checked GitHub Actions workflow runs for the latest documentation commit: none were returned. No CI/browser test evidence is available from that check.
- PR #391 remains open and unmerged. GitHub previously reported `mergeable: false`; do not force merge. The connector did not expose a conflict explanation in the checks performed here.

## 7. Merge and post-merge source verification — 29 Nov 2026

- Pull Request #391 was successfully squash-merged into `main`.
- Merge commit: `ce4caa63e0b6df26f99f2b042f8ad312d28a8c3a`
- Pull request: https://github.com/barsulkhan/InfoJano/pull/391
- Post-merge GitHub source fetch verified: `index.html` no longer contains the old DeepSeek Worker endpoint and contains the paused AI notice; `text-counter.html` contains the FAQ and Unicode code-point count; `privacy-policy.html` contains the AI disclosure and updated date; `sitemap.xml` and `sitemap.txt` no longer include the 33 satellite URLs; main English `number-to-words.html` and `percentage.html` remain indexable.
- No GitHub Actions workflow runs were returned for the merge commit. This repository may use GitHub Pages' built-in deployment, but deployment status was not confirmed here.
- Live website verification, Googlebot recrawl, Search Console URL inspection and AdSense review remain outstanding. Do not claim the site is live with these changes until an actual production fetch confirms it.

## 8. Additional privacy-policy and production-snapshot review — 29 Nov 2026

### Additional official Google guidance reviewed

- Google AdSense Help — Required content: https://support.google.com/adsense/answer/1348695?ctx=as2
- Google Publisher Policies — Privacy disclosures: https://support.google.com/publisherpolicies/answer/10437794?hl=en
- Google — How Google uses information from partner sites/apps: https://policies.google.com/technologies/partner-sites?hl=en-IN

Key requirements include disclosing Google's and other third-party advertising cookies/technologies, data use and sharing, and providing users with relevant privacy choices/opt-out information. Requirements can depend on region, consent and account setup.

### Source-level checks

- `privacy-policy.html` includes Google AdSense, cookies/identifiers, third-party ad vendors, Ads Settings, Google partner-site data-use information, and references to Privacy & Messaging.
- `site-footer.js` adds a “Privacy and cookie settings” link and calls the Google Privacy & Messaging revocation API when available. It includes a fallback status if the API cannot load.
- `ads.txt` contains a Google seller record for publisher ID `pub-2908196513377151`.
- `robots.txt` allows crawling and references `https://infojano.com/sitemap.xml`.
- These are source-level observations only. They do not confirm that a live consent message appears in every required region, that the revocation control works in a real browser, or that the ads.txt record is recognized by Google's crawler.

### Public website fetch after merge

A web retrieval of `https://infojano.com/` and `https://infojano.com/text-counter.html` still returned the older visible About text, AI chat input and Text Counter explanatory section. The repository `main` source already contains the updated versions. This may reflect deployment delay or crawler/cache behavior; the cause is not established. Therefore production deployment is **not verified**. Recheck with a normal browser and a fresh HTTP fetch before stating the changes are live.

### Next steps added

1. Confirm GitHub Pages deployment source/status and whether the merged commit has propagated.
2. Once propagated, verify live homepage About and paused AI notice, Text Counter FAQ/labels, Privacy Policy, and sitemap contents in a normal browser and fresh HTTP fetch.
3. Test the footer privacy-settings revocation link in a browser and test consent behavior in relevant regions without assuming the account configuration.
4. Confirm the publisher ID and ads.txt status against the owner's AdSense account; do not assume the source file's presence means Google has approved it.


## 2026-11-29 — প্রথম ৫টি verification work batch

### 1) GitHub Pages deployment
- Repository metadata confirms public repository, default branch `main`, and `has_pages: true`.
- GitHub Actions workflow inventory contains no repository-authored Pages deployment YAML; it does contain `global-footer-qa.yml` and several browser-QA workflows. The dynamic GitHub Pages build/deployment is managed by GitHub itself.
- GitHub Actions API showed dynamic run **#3471**, ID `46220311881`, for head commit `6e801e43ca782bd8f136513788b23dec6ac1540e`, created at `2026-11-29T03:25:47Z`. At the moment it was checked, status was **pending** and the jobs endpoint returned no jobs yet.
- GitHub connector does not expose repository Pages settings endpoint in this session; therefore publishing source branch/folder could not be read directly. Do not assume the exact source configuration.
- Official GitHub guidance says Pages can publish from a branch/folder or from GitHub Actions; Pages settings is the authoritative place to identify the selected source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### 2) Live-site propagation check
- Fresh public text retrieval of `https://infojano.com/` still showed the older About text and the AI Assistant prompt input/model selector, rather than the updated About copy and paused-AI notice in `main`.
- Fresh public text retrieval of `https://infojano.com/text-counter.html` still showed the old explanatory section and awkward “character sentence” keyword paragraph; current `main` source has the replacement explanation/FAQ and Unicode code-point counting.
- The live viewer could not retrieve `/ads.txt`, `/privacy-policy.html` or `/sitemap.xml` in this check. This is a viewer limitation, not proof those resources return an HTTP error.
- Because the Pages build run was pending at the check and production content was stale, production propagation is **not yet verified**. Recheck the Pages run until completed, then retest the live pages with a normal browser and fresh HTTP response. Do not manually change DNS, redirects or Pages settings as part of this source-quality batch.

### 3) Privacy settings / consent revocation
- Source review of `site-footer.js`: footer adds a “Privacy and cookie settings” link; on click it ensures the AdSense script is loaded, queues a `CONSENT_API_READY` callback and calls `googlefc.showRevocationMessage()` when the API is available. A visible fallback message appears if the API does not load.
- Official Google Privacy & Messaging API documentation confirms that `CONSENT_API_READY` is a supported callback and `showRevocationMessage()` clears an existing EU regulations consent record and reopens the EU regulations message: https://developers.google.com/funding-choices/fc-api-docs
- This confirms the source uses a documented API pattern, but **does not prove runtime success**. No interactive browser click, regional consent simulation, or AdSense account configuration check was available.
- Scope note: the documented `showRevocationMessage()` behavior is specifically for EU regulations consent; do not assume it alone covers every US-state privacy choice or all regional consent flows. Review account-configured messages and regional behavior in a real browser before claiming complete consent compliance.

### 4) ads.txt and publisher ID
- Current GitHub `main` `ads.txt` contains exactly: `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`.
- The shared footer's AdSense script URL uses `ca-pub-2908196513377151`; source-level publisher IDs therefore match.
- Google's documented ads.txt format matches the four fields in this line: https://support.google.com/adsense/answer/12171612?hl=en-EN
- Google's AdSense Sites dashboard is the authoritative place to verify site approval and ads.txt status (for example Authorized / Not found / Unauthorized): https://support.google.com/adsense/answer/12170222
- Owner's AdSense account was not accessible in this session and public live `/ads.txt` retrieval failed in the web viewer. Thus account ownership, Google crawler visibility, ads.txt Authorized status and site Ready status remain **unverified**. No ads.txt edit was needed based on repository source alone.

### 5) Key calculator source review (static only)
- `number-to-words.html`: main converter UI, Indian/international formats, bulk input and conversion/copy/speak actions are present; conversion logic is in the inline script and local locale helper. No browser interaction or edge-case execution was run.
- `percentage.html`: multiple modes, validation/result/formula output, reset/copy/share/history and quick-mode links are present. Static inspection only; numerical test cases were not executed in a browser.
- `currency-converter.html`: fetches latest rates from ExchangeRate-API and historical data from Frankfurter; includes loading/error states, refresh/swap, comparison and fee calculations. These external services, CORS/network behavior and live-rate accuracy were not runtime-tested.
- `savings.html` (actual repository filename; no `savings-calculator.html` at root): has input validation and future-value calculation; source explains assumed monthly rate and end-of-month contribution convention. No numeric runtime test was run.
- `bmr-calculator.html`: this file is an explanatory page with an educational caveat and a CTA to `bmi.html?tool=bmr`; it is not itself a standalone calculator form. The linked BMI/BMR flow still needs browser verification before its operation can be certified.
- The existing `tool-regression-browser-tests.yml` is configured for QR, UPI QR, image resizer and percentage (pull-request/manual triggers); it does not cover all five pages above. The `global-footer-qa.yml` workflow validates shared footer coverage but is not a calculator runtime test.
- Result: **source inspection only**. No browser, mobile, keyboard, accessibility, numerical test suite or external API runtime result is claimed.

### Batch outcome and next actions
- No website source, DNS, redirect, Pages configuration, Hero Banner, Header or Navigation files were changed in this verification batch.
- Outstanding blockers: wait/check the Pages deployment run; retest live content after deployment; run actual browser tests for the five calculator flows; test the privacy link and regional consent messages; verify ads.txt/site status inside the owner's AdSense Sites dashboard.
- Rollback: not applicable (documentation/verification only).
- Additional official references reviewed: Google CMP setup https://support.google.com/adsense/answer/7670013?hl=en ; certified CMP requirements for EEA/UK/Switzerland https://support.google.com/adsense/answer/13554116?hl=en


### Deployment queue recheck — 29 Nov 2026
- After the verification notes were committed, the dynamic Pages run for `6e801e43ca782bd8f136513788b23dec6ac1540e` changed from pending to **completed / cancelled**.
- The next dynamic Pages run for research-log commit `e9c4fcdd4b8f4e78a589633618f92f98566986a3` was **pending**, and the subsequent run for handoff commit `083121c763d4f41dcc71c94e8362f30aedea92e9` was **queued** at the latest check.
- Earlier adjacent Pages runs were also cancelled. This suggests commits are superseding/cancelling one another while deployment requests queue; it does not establish a successful production deploy. Wait for the newest run to complete successfully, then re-fetch live content.
- Latest run links: https://github.com/barsulkhan/InfoJano/actions/runs/46220556275 and https://github.com/barsulkhan/InfoJano/actions/runs/46220551549


## AdSense approval readiness audit — 29 Nov 2026

- Added detailed report: `docs/ADSENSE_APPROVAL_READINESS_AUDIT_2026-11-29.md`.
- Reviewed current official Google guidance on site readiness, common approval issues, Publisher Policies, and CMP requirements for personalized ads in the EEA/UK/Switzerland.
- Live homepage extraction showed 24 Popular Tools, a separate Explore All Tools directory, seven guide topics, About content, and an AI Assistant prompt/model UI. Current `main/index.html` instead shows the paused-AI notice and says no prompts are sent. This is a live/source deployment mismatch; no conclusion is made about whether the old live form actually transmits prompts.
- Current source review confirmed homepage canonical/index directive, a 12-section privacy policy, contact page, ads.txt publisher line, robots.txt sitemap reference, and sitemap omission of the previously paused satellite URLs.
- Recommendation: preserve all useful core tools; retain the 33 similar satellite URLs as reversible `noindex,follow`; prioritize live deployment parity, AdSense account/Policy Center status, ads.txt authorization, CMP verification, and real tool QA. Do not shut down the main tools for page-count reduction.
- No website source, SEO metadata, sitemap, DNS, redirect, hosting, or AdSense account settings changed. Hero Banner, Header, and Navigation untouched. No browser interaction, CMP regional test, AdSense dashboard check, or deployment success is claimed.
- Official sources: https://support.google.com/adsense/answer/7299563?hl=en ; https://support.google.com/adsense/answer/81904?hl=en ; https://support.google.com/publisherpolicies/answer/48182?hl=en ; https://support.google.com/adsense/answer/13554116?hl=en ; https://support.google.com/adsense/answer/7670013?hl=en


## 2026-11-29 — Live propagation recheck and public-read limitations

- Fresh public retrieval of `https://infojano.com/` now shows the updated About copy and the in-page “AI Assistant temporarily unavailable” notice. The previous floating prompt/model UI is absent from the retrieved homepage text.
- Fresh public retrieval of `https://infojano.com/text-counter.html` now shows the revised explanatory section, character-count rules, privacy FAQ and reading-time caveat. This confirms live text parity for these two reviewed pages; it is not a full browser or interaction test.
- Fresh public retrieval of `https://infojano.com/privacy-policy.html` succeeds and shows the 29 November 2026 policy revision, AdSense/third-party disclosures, AI pause disclosure and an instruction to open Privacy and cookie settings from the homepage.
- Read-only `main` source check: `ads.txt` contains the expected Google seller line matching the AdSense client ID used in the shared footer; `robots.txt` allows crawling and references `https://infojano.com/sitemap.xml`; `sitemap.xml` currently contains 75 URL entries. The public web reader could not retrieve `ads.txt`, `robots.txt` or `sitemap.xml`, so their live HTTP status/content and Google's crawler recognition remain unverified.
- `index.html` loads `site-footer.js`; the shared footer source creates a “Privacy and cookie settings” link and calls Google's `CONSENT_API_READY` / `showRevocationMessage()` flow. This remains source-level evidence only: no interactive browser click, regional consent simulation or AdSense account configuration was tested.
- GitHub Pages deployment-run details and the selected Pages publishing source were not available through the connected GitHub actions. Live content parity is now observed for the homepage and Text Counter, but no specific successful Pages run or deployment mechanism is claimed.
- No website source, SEO metadata, sitemap, DNS, redirect, hosting, AdSense account or protected Hero Banner/Header/Navigation settings were changed in this verification batch.
- Next: obtain the owner's AdSense Sites/Policy Center and ads.txt status evidence; verify the privacy-settings link and consent message in a real browser for applicable regions; then continue page-by-page functional and unique-help-content QA. Keep core tools available and retain the approved reversible noindex treatment for the 33 near-duplicate satellite pages.


## 2026-11-29 — Google Search Console property and old GitHub Pages URL investigation

- Read-only OpenSEO/Search Console project inventory found two projects:
  - `InfoJano SEO` (domain `infojano.com`) is bound to `sc-domain:infojano.com`.
  - A separate historical `USAJIO — Personal Finance Calculators` project is bound to `https://barsulkhan.github.io/USAJIO/`.
- The connected Google account also lists these verified properties: `sc-domain:infojano.com`, `https://barsulkhan.github.io/USAJIO/`, and `https://barsulkhan.github.io/InfoJano/`. The GitHub Pages URL-prefix property is separate from the InfoJano domain property; it is not included in `sc-domain:infojano.com`.
- For the correctly selected InfoJano domain property, Search Console performance for 2026-10-30 through 2026-11-26 returned 68 page URLs, 7,465 impressions and 17 clicks. The homepage row had 6 impressions and 1 click; other InfoJano pages also had impressions/clicks. Therefore the connected domain property is not returning an empty report.
- URL Inspection on the selected domain property:
  - `https://infojano.com/`: PASS, Submitted and indexed, last crawl 2026-11-25, fetch successful, declared and Google-selected canonical both `https://infojano.com/`.
  - `https://infojano.com/text-counter.html`: PASS, Submitted and indexed, fetch successful, declared and Google-selected canonical both `https://infojano.com/text-counter.html`.
- Attempting to inspect `https://barsulkhan.github.io/InfoJano/` and its Text Counter URL through the currently bound InfoJano project was denied because URL Inspection reads only the project's selected property. The property is listed as siteOwner in the connected-account inventory, but its indexing status has not been queried here. No property binding was changed.
- Repository root `CNAME` contains `infojano.com`; homepage and Text Counter source declare self-canonicals on `infojano.com`. This supports the custom-domain setup but does not by itself prove the old GitHub Pages URL's current HTTP redirect behavior.
- Google documentation confirms a Domain property includes protocols, subdomains and paths only under that root domain; `barsulkhan.github.io/InfoJano/` is a separate URL-prefix property. Google recommends using URL Inspection to compare declared and Google-selected canonicals; redirects and canonical signals help Google consolidate duplicate URLs.
- Diagnosis: the likely confusion is selecting the retained GitHub Pages URL-prefix property in the Search Console property selector instead of `sc-domain:infojano.com`, or expecting the new domain property to include the unrelated `github.io` hostname. Current evidence does not show that Google has selected the old GitHub URL as canonical for the inspected main-domain pages. Low homepage impressions are a separate visibility/ranking issue, not proof of a property or canonical failure.
- No Search Console property selection, verification, website source, DNS, redirect, hosting or AdSense setting was changed. The old GitHub Pages property was not removed.
- Next: if the old property itself needs a full index/canonical audit, inspect it while explicitly selecting `https://barsulkhan.github.io/InfoJano/` in Search Console (or bind it temporarily in a separate audit project); do not remove it until its indexed URL inventory and redirects are understood. If the user is seeing an actual Google result that opens the old host, capture the exact query and result URL and inspect that exact URL.


## 7. Follow-up content cleanup — 29 Nov 2026

**Owner authorization:** The site owner explicitly authorized the follow-up fixes in this conversation.

**Branch:** `adsense-low-value-content-fixes-2026-11-29`

### Changes in this batch

- `percentage.html`: removed the redundant “Common Percentage Calculator Questions” block, which repeated keyword variations and added no distinct user guidance. Existing percentage examples, calculator modes, formula explanations, FAQ, canonical metadata and calculator script remain.
- `url-qr-code-generator.html`: replaced the “What people search for” keyword list with practical guidance on checking the destination URL, HTTPS, permanence of the encoded address, mobile scanning, and print testing.
- `bulk-qr-generator.html`: replaced two repeated search-phrase blocks with practical CSV/list preparation guidance, verified against the existing parser's recognized first-column headers (`value`, `url`, `link`, `text`, `data`), duplicate review, destination checks and sample scanning.

### Validation performed

- Re-fetched all three files from the work branch.
- Confirmed the old search-phrase headings/blocks are absent.
- Confirmed one opening and closing `main` element in each file.
- Confirmed the percentage calculator mode script, bulk CSV parser and URL QR Maker link remain present.
- No CSS, JavaScript, calculator logic, shared navigation, protected print workflow, account setting, DNS or hosting configuration was changed in this batch.
- These are source-level checks only; browser interaction and live deployment tests remain pending until the PR is reviewed and merged.

**Status:** prepared on the work branch; not yet merged or deployed. Do not request AdSense review based only on this batch.


## 8. Site-wide source review and content cleanup — 29 Nov 2026

**Owner authorization:** The site owner authorized the remaining site-quality work in this conversation.

**Branch:** `adsense-sitewide-quality-followup-2026-11-29`

### Full sitemap source review

- Parsed the repository sitemap: 75 URLs at the time of review.
- Read the source of all 75 sitemap HTML pages and checked title, meta description, canonical, robots directive, H1 count, main landmark pairing and approximate visible word count.
- All 75 sampled sitemap pages had one H1 and one balanced main landmark. Canonical URLs matched the corresponding infojano.com page in the source scan. No sitemap page had a missing title or missing meta description.
- The source review found no reason to change calculator, conversion, image, QR generation, ID-print, or other tool logic.
- The OpenSEO same-origin crawler separately completed 50 pages and reported only the page-budget warning; 77 discovered URLs remained uncrawled by that 50-page run. This is a crawl coverage limit, not 77 confirmed defects.
- The sitemap contains 75 URLs; 33 satellite pages in the Number-to-Words and Percentage families are intentionally marked `noindex,follow` and are not included in the sitemap. Their source was sampled for metadata and page length. They remain available as tool-specific entry points; no redirects or deletions were made.

### Changes in this batch

- `percentage-pt-br.html`: replaced a visible paragraph repeating Portuguese search-query variants with useful guidance distinguishing “X% of a value” from “what percentage one part is of a total”, plus a discount calculation example. Calculator code, metadata and canonical remain unchanged.
- `bmi-calculation-guide.html`, `bmi-weight-categories.html`, `bmi-healthy-weight-range.html`, and `bmi-health-guide.html`: removed both visible keyword-cloud sections and replaced the lower phrase lists with relevant WHO/CDC references. Existing explanations, examples, FAQs and health-information notices remain; no medical claims or calculator logic were changed.
- `what-happened-on-my-birthday.html`: replaced a search-phrase paragraph with instructions for reading the date-based historical results and checking each event's displayed year and source.
- `sitemap.xml`: added the existing, canonical, indexable `percentage-pt-br.html` page. Search Console inspection on 29 Nov reported it indexed with its own canonical; the previous sitemap omitted it.
- `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md`: recorded this source review and its limits.

### Existing findings confirmed

- `text-counter.html` now has practical explanations of word/character counting rules, Unicode code points, reading-time estimates, browser processing and limitations; the earlier keyword-repetition finding no longer applies to the current source.
- The homepage About section contains several substantive paragraphs describing tool scope, examples, limitations and privacy links; a separate About page is not necessary solely to add another URL.
- BMI guide pages contain general-screening disclaimers and useful examples; no medical recommendations were added.
- `robots.txt` source permits crawling and references the sitemap.
- `ads.txt` source contains `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`. Live delivery of `ads.txt`, `robots.txt` and the sitemap could not be confirmed by the public page reader during this run.
- The footer source loads the AdSense script and exposes the Google Privacy & Messaging revocation API. Source presence does not prove the AdSense account's consent message, regional display, certified CMP configuration or consent signals are correctly configured.
- Search Console property `sc-domain:infojano.com` is connected. The 3-month final-data read (through 26 Nov 2026) reported 17 clicks and 7,397 impressions across device rows. Brazil contributed 3,796 impressions and 1 click; India contributed 1,070 impressions and 5 clicks. These are Search Console measurements, not traffic forecasts.
- Search Console inspection reported the homepage, privacy policy, contact page, QR Maker, Number-to-Words main page, BMI guide, Portuguese discount and Portuguese percentage page indexed with matching declared/Google canonical URLs. These inspections do not establish AdSense approval.
- The homepage inspection included unrelated external referring URLs. They are not proof of a site compromise; no disavow, DNS or security change was made.

### Validation and deployment status

- Source checks on the modified files confirmed one H1 and balanced main landmarks.
- Existing page scripts and calculation logic were not modified.
- The previous follow-up PR #403 was merged after all three checks passed: browser regression, APK build and global footer QA.
- This batch is prepared on the branch above; browser regression and build checks must pass before merge and the Pages deployment workflow must succeed afterward.
- No AdSense review request was submitted. AdSense account status, live CMP configuration, real-user consent display, and live `ads.txt` delivery remain account/live-environment checks, not source-code facts.



## 2026-12-11 — Tool-family documentation reconciled

- The 29 November static comparison and consolidation recommendations have been preserved in the dedicated documents `docs/TOOL_FAMILY_CONSOLIDATION_PLAN_2026-11-29.md` and `docs/TOOL_FAMILY_PAGE_COMPARISON_2026-11-29.md`.
- This is historical research, not a fresh crawl, current indexing verification, browser QA, or an AdSense policy determination. Re-check live page state before acting on any recommendation.
- The original AdSense research history in this file is retained; this entry only adds cross-references and clarifies the evidence limits.
- No AdSense review was resubmitted. No website source, sitemap, canonical, robots, DNS, redirect, Header, Hero Banner, or deployment setting was changed.
- Any future consolidation implementation still requires exact file-specific owner approval under `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md`.
