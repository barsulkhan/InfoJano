# InfoJano — Project Handoff & Operations Log

> এই নথি ভবিষ্যৎ ChatGPT/ডেভেলপার সেশনে প্রকল্পের ধারাবাহিকতা বজায় রাখার প্রধান রেফারেন্স। কাজ শুরুর আগে এটি, তারপর PROJECT_RULES.md, এবং প্রয়োজনমতো সংশ্লিষ্ট audit log পড়তে হবে।
>
> শেষ আপডেট: 28 November 2026
> Repository: https://github.com/barsulkhan/InfoJano
> Live site: https://infojano.com/

## 1. স্থায়ী কাজের নিয়ম

- পরিবর্তনের আগে PROJECT_RULES.md পড়তে হবে।
- মালিকের স্পষ্ট অনুমতি ছাড়া website code, HTML/CSS/JS, assets, configuration, protected workflow, feature, deployment বা DNS/hosting setting পরিবর্তন করা যাবে না।
- এই handoff/log/README-র মতো documentation update করার অনুমতি ব্যবহারকারী 28 Nov 2026-এ স্পষ্টভাবে দিয়েছেন। এই অনুমতি website code বা hosting settings পরিবর্তনের অনুমতি নয়।
- কাজের আগে বর্তমান অবস্থা যাচাই করতে হবে; অনুমানকে fact হিসেবে লেখা যাবে না।
- প্রতিটি কাজের log-এ তারিখ, উদ্দেশ্য, আগের অবস্থা/সমস্যা, কী করা হয়েছে, কীভাবে পরীক্ষা হয়েছে, ফলাফল, অমীমাংসিত বিষয় এবং পরবর্তী পদক্ষেপ লিখতে হবে।
- কোনো secret, password, API key, private token বা ব্যক্তিগত account identifier এই নথিতে রাখা যাবে না।

## 2. ডোমেইন, registrar, DNS ও hosting — বর্তমান জানা তথ্য

### Domain / registrar
- Domain: infojano.com
- Spaceship-এর Domain Manager / Advanced DNS স্ক্রিনে domain দেখা গেছে; তাই বর্তমান registrar/domain account provider হিসেবে Spaceship নিশ্চিত।
- Domain কোথায়/কীভাবে প্রথম purchase করা হয়েছিল, purchase date, order number বা payment details এই কথোপকথনের প্রমাণে নিশ্চিত নয়। ভবিষ্যতে প্রয়োজন হলে Spaceship-এর domain order/invoice history দেখে নিশ্চিত করতে হবে; ব্যবহারকারীকে অকারণে আবার জিজ্ঞাসা করা যাবে না।
- ব্যবহারকারীর দেওয়া screenshot-এ Spaceship-এ আগের nameserver ছিল launch1.spaceship.net এবং launch2.spaceship.net।

### Nameserver delegation
- Spaceship থেকে Cloudflare custom nameservers-এ পরিবর্তন করা হয়েছে:
  - ursula.ns.cloudflare.com
  - marek.ns.cloudflare.com
- Spaceship propagation detail screen-এ এক পর্যায়ে status In propagation ছিল; পরের screenshot-এ status ONLINE দেখা যায়।
- Cloudflare dashboard-এ “Your domain is now protected by Cloudflare” / domain protected confirmation দেখা গেছে।
- তাই 28 Nov 2026-এর শেষ screenshot অনুযায়ী Cloudflare onboarding/activation সফল হয়েছে বলে UI-তে দেখা গেছে। DNS resolution/SSL পুরোপুরি সব network-এ যাচাই হয়েছে—এমন দাবি করা যাবে না।

### Cloudflare DNS records — screenshot-এ দেখা imported records

| Name | Type | Content | Proxy status |
|---|---|---|---|
| infojano.com | A | 185.199.108.153 | Proxied |
| infojano.com | A | 185.199.109.153 | Proxied |
| infojano.com | A | 185.199.110.153 | Proxied |
| infojano.com | A | 185.199.111.153 | Proxied |
| www.infojano.com | CNAME | barsulkhan.github.io | Proxied |
| infojano.com | TXT | Google site verification token | DNS only |

- Screenshot-এ 6টি record দেখা গিয়েছিল; TXT token-এর সম্পূর্ণ value এখানে ইচ্ছাকৃতভাবে কপি করা হয়নি।
- Cloudflare DNS screen-এ email recommendation দেখা গিয়েছিল: @infojano.com address-এ email পৌঁছাবে না, MX record নেই। ব্যবহারকারী জানিয়েছেন তিনি @infojano.com email ব্যবহার করেন না। ভবিষ্যতে email চালু করতে চাইলে MX/SPF/DKIM/DMARC আলাদা করে configure করতে হবে।
- DNS records/Proxy status ভবিষ্যতে Cloudflare dashboard-এ পুনরায় যাচাই করতে হবে; screenshot-এর অবস্থা পরবর্তীতে বদলাতে পারে।

### Website hosting / source
- GitHub repository: barsulkhan/InfoJano
- Default branch: main
- Hosting: GitHub Pages (repository metadata-তে Pages enabled ছিল)
- Root CNAME file content: infojano.com
- Root CNAME এবং GitHub Pages configuration বদলানো হয়নি।
- Cloudflare এখানে DNS/proxy/edge layer; website source repository GitHub-এই।

## 3. 28 November 2026 — Cloudflare redirect: /tools.html

### কেন কাজটি করা হয়েছে
- Google Search Console-এর পুরোনো record-এ https://infojano.com/tools.html Not found (404) দেখাচ্ছিল; last crawl ছিল 18 Nov 2026।
- PR #389-এ site-এর পরিচিত internal navigation references index.html#toolGrid-এ সংশোধন করা হয়েছিল। ফলে current internal links আর পুরোনো tools.html path ব্যবহার করছিল না।
- পরেও পুরোনো external/bookmarked URL-এ কেউ এলে Tools section-এ পাঠানোর জন্য Cloudflare edge redirect বেছে নেওয়া হয়।
- GitHub Pages-এর জন্য Cloudflare Pages-এর _redirects file ব্যবহার করা ঠিক হবে না; repository-তে root _redirects, _config.yml, wrangler.toml ছিল না। এই কাজের জন্য Cloudflare Redirect Rules ব্যবহার করা হয়েছে।

### Cloudflare UI-তে তৈরি করা rule
- Rule name: InfoJano Tools Page Redirect
- Rule type: Single Redirect / Static URL redirect
- Match field: URI Path
- Operator: equals
- Value: /tools.html
- Expression preview screenshot-এ: (http.request.uri.path eq "/tools.html")
- Destination: https://infojano.com/index.html#toolGrid
- Status code: 301 — Permanent Redirect
- Preserve query string: Off (user unticked it before deployment)
- Cloudflare rule validation: Passed
- Rule deployed: Cloudflare list showed 1 of 10 Redirect Rules and the name “InfoJano Tools Page Redirect”.
- Note: Screenshot-এ match expression-এ host condition ছিল না; এটি zone-এর মধ্যে URI path /tools.html match করে। ভবিষ্যতে host-specific matching দরকার মনে হলে আগে rule inspect করে প্রভাব যাচাই করতে হবে; এখনকার rule অকারণে পরিবর্তন করা যাবে না।

### Live test — user screenshot evidence
- ব্যবহারকারী mobile Chrome-এ https://infojano.com/tools.html খুলেছেন।
- Browser address bar-এ infojano.com/index.html দেখা গেছে।
- Page-এ InfoJano homepage এবং Popular Tools grid দেখা গেছে।
- এই screenshot-এ browser URL fragment #toolGrid স্পষ্ট দেখা যায়নি; তাই safe statement: redirect homepage/index page-এ নিয়ে গেছে এবং Tools grid একই screen-এ দৃশ্যমান ছিল। Full HTTP response headers বা exact fragment retention আলাদাভাবে network-level test করা হয়নি।
- ব্যবহারকারীর screenshot-এ page-এ “No matching tool found…” message-ও দেখা গেছে; এটি redirect target rendering-এর বাইরে আলাদা UI/search-state বিষয় হতে পারে। Redirect success-এর জন্য এটি HTTP failure প্রমাণ করে না।
- Conclusion: UI-level test successful; full 301 response/header verification এখনো করা হয়নি।

## 4. আগের 404 / SEO কাজের রেফারেন্স

সম্পূর্ণ historical findings, PRs, Search Console inspection, crawler limits ও remaining issues এখানে আছে:
- InfoJano_404_Problems_and_Fixes_2026-11-28.md

গুরুত্বপূর্ণ রেফারেন্স:
- PR #389: https://github.com/barsulkhan/InfoJano/pull/389 — broken internal navigation fixes.
- Merge commit: 35934604560744b89c2a7dcf43565245bab3130d.
- PR #390: https://github.com/barsulkhan/InfoJano/pull/390 — image-resizer.html metadata shortening.
- Merge commit: 349e15ae48f70c13e8e0a1067cb39a5055f6a4c9.
- Audit log-এ Search Console canonical duplication (Google choosing barsulkhan.github.io/InfoJano/... for some pages), stale crawl records, and indexing follow-ups documented.
- 50-page crawler limit meant all discovered pages were not fully crawled in those runs.
- Random missing-path test in audit log returned HTTP 404.
- Do not treat “URL unknown to Google” or “Crawled — currently not indexed” as proof of HTTP 404.

## 5. ভুল/ঝুঁকি এবং কীভাবে এড়ানো হয়েছে

1. ভুল hosting assumption এড়ানো: GitHub Pages site-এ Cloudflare Pages-এর _redirects file যোগ করার বদলে Cloudflare Redirect Rules নেওয়া হয়েছে।
2. Nameserver propagation চলাকালে তাড়াহুড়ো না করা: Spaceship UI প্রথমে “In propagation” দেখিয়েছিল; পরে ONLINE/Cloudflare protected confirmation এসেছে।
3. Query string অপ্রয়োজনে বহন না করা: redirect form-এ Preserve query string untick করা হয়েছে।
4. ভুলভাবে “সব verified” না বলা: mobile browser screenshot destination page দেখিয়েছে; কিন্তু raw HTTP 301 headers, DNS resolver-by-resolver propagation, TLS configuration independently পরীক্ষা করা হয়নি।
5. Purchase history অনুমান না করা: Spaceship registrar/provider নিশ্চিত, কিন্তু original order/purchase details এখনও অজানা; invoice history ছাড়া বানিয়ে লেখা যাবে না।

## 6. পরবর্তীবার কাজ শুরু করার checklist

1. এই নথি এবং PROJECT_RULES.md পড়ুন।
2. ব্যবহারকারীকে একই তথ্য আবার জিজ্ঞাসা করার আগে এই নথি, GitHub repository, Cloudflare/Spaceship screenshots বা connected source-এ খুঁজুন।
3. Cloudflare zone status, nameservers, DNS records ও proxy state বর্তমান dashboard-এ inspect করুন; পুরোনো screenshot-কে current state ধরে নেবেন না।
4. Redirect Rules-এ InfoJano Tools Page Redirect আছে কি না, Enabled status কী, expression/destination/status code ঠিক আছে কি না inspect করুন।
5. প্রয়োজন হলে fresh browser/incognito এবং network-level response/header test করে /tools.html-এর 301, Location target, final page এবং unrelated 404 behaviour যাচাই করুন।
6. Registrar purchase date/order details দরকার হলে Spaceship account-এর order/invoice history দেখুন। Password/OTP বা payment credentials চাইবেন/সংরক্ষণ করবেন না।
7. নতুন কাজ শেষ হলে এই নথিতে dated entry যোগ করুন এবং README-র quick status update করুন।
8. Documentation update-এর বাইরে কোনো site code, DNS, nameserver, redirect, SSL বা hosting configuration change করার আগে আলাদা explicit approval নিন।

## 7. Current status snapshot (28 Nov 2026)

| Area | Status |
|---|---|
| GitHub Pages + custom domain | Configured; repo CNAME is infojano.com |
| Registrar/domain account | Spaceship |
| Authoritative nameservers | Cloudflare assigned nameservers; latest screenshot ONLINE |
| Cloudflare DNS import | 6 records visible; four apex A + www CNAME proxied, Google TXT DNS-only |
| Cloudflare zone | Dashboard showed domain protected by Cloudflare |
| /tools.html redirect | Rule deployed; mobile UI test landed on index page with Popular Tools visible |
| Exact HTTP 301 headers | Not independently checked |
| Original domain purchase date/order | Not yet confirmed from invoice/order history |
| Search Console canonical consolidation | Historical unresolved items documented in SEO audit; recheck before changing |
| Site code changes in this Cloudflare session | None |

---
এই নথি একটি operational handoff; live settings বদলালে বা নতুন test result এলে তারিখসহ update করতে হবে।


## 8. পরবর্তী কাজের সূচি / Roadmap — পরবর্তী সেশন থেকে

> এই সূচি কাজের অগ্রাধিকার অনুযায়ী সাজানো। প্রতিটি ধাপে আগে read-only inspection/test; কোনো configuration বা code change প্রয়োজন হলে কাজ শুরুর আগে মালিকের স্পষ্ট অনুমতি নিতে হবে।

### Phase 1 — Hosting ও redirect নিশ্চিত করা (প্রথমে)
- [ ] Cloudflare Overview-এ zone Active/healthy আছে কি না বর্তমান status দেখা।
- [ ] Spaceship-এ nameserver delegation এখনও Cloudflare-এর assigned nameserver-এ আছে কি না যাচাই।
- [ ] Cloudflare DNS-এ apex-এর চারটি GitHub Pages A record, www CNAME এবং Google verification TXT এখনও সঠিক আছে কি না পরীক্ষা; proxy status নথিভুক্ত করা।
- [ ] Cloudflare Redirect Rules-এ “InfoJano Tools Page Redirect” enabled কি না, match expression `(http.request.uri.path eq "/tools.html")`, destination `https://infojano.com/index.html#toolGrid`, status 301 এবং Preserve query string Off আছে কি না inspect করা।
- [ ] Browser DevTools বা উপযুক্ত HTTP header checker দিয়ে `/tools.html`-এর response status 301 এবং Location header পরীক্ষা; final destination, fragment/Tools section এবং query-string আচরণ যাচাই।
- [ ] `www.infojano.com` ও `infojano.com` উভয় host-এর HTTPS/redirect আচরণ পরীক্ষা।
- [ ] একটি নতুন random nonexistent path পরীক্ষা করে সেটি এখনও genuine 404 দেয় কি না নিশ্চিত করা; 404 page-কে homepage-এ blanket redirect করা যাবে না।

### Phase 2 — Google Search Console follow-up
- [ ] আগের SEO audit-এর 108 sitemap URL-এর status list-কে baseline হিসেবে ব্যবহার করা।
- [ ] Google recrawl হয়েছে কি না দেখে আগে যেসব page Crawled — currently not indexed ছিল (image-compressor, image-resizer, time-calculator, age-in-days-calculator) সেগুলো পুনরায় inspect করা।
- [ ] আগে Google-এর selected canonical GitHub Pages host-এ যাওয়া 10টি duplicate URL এবং 2টি alternate canonical URL পুনরায় inspect করা।
- [ ] Google-selected canonical ও current user-declared canonical তুলনা করে host consolidation-এর প্রকৃত scope নির্ধারণ করা।
- [ ] Search Console-এর URL unknown status-এ থাকা ছয়টি URL-এর live HTTP status আলাদাভাবে পরীক্ষা; unknown মানেই 404 নয়।
- [ ] প্রমাণ সংগ্রহের পরই প্রয়োজন হলে Search Console-এ Validate Fix / Request Indexing-এর উপযুক্ত পদক্ষেপ নেওয়া; কোনো indexing ফল নিশ্চিত না হলে নিশ্চিত বলে লেখা যাবে না।

### Phase 3 — Domain purchase history ও account documentation
- [ ] Spaceship-এর Domain/Order/Invoice history থেকে original purchase date ও order details দেখা; বর্তমান provider হিসেবে Spaceship ইতিমধ্যে নিশ্চিত।
- [ ] প্রয়োজনীয় তথ্যের শুধু non-sensitive অংশ নথিতে লেখা; password, OTP, payment credentials, full payment-card details বা secret token কখনো সংরক্ষণ নয়।
- [ ] MX record নেই—এই আগের observation পুনরায় DNS screen-এ যাচাই; ব্যবহারকারী ভবিষ্যতে domain email ব্যবহার করতে চাইলে তবেই mail DNS পরিকল্পনা করা।

### Phase 4 — Site quality ও SEO audit (hosting স্থিতিশীল হওয়ার পরে)
- [ ] আগের crawler audit-এর 50-page cap মাথায় রেখে বাকি discovered URLs-সহ যতটা সম্ভব পূর্ণ site crawl করা।
- [ ] broken internal links, HTTP 4xx/5xx, redirect chains/loops, canonical, sitemap coverage এবং robots.txt আলাদাভাবে পরীক্ষা।
- [ ] image-resizer metadata fix deploy-এর পর crawler ও Google recrawl evidence পরীক্ষা।
- [ ] প্রতিটি finding-কে severity, affected URL, evidence, recommended fix এবং approval status-সহ log করা।
- [ ] কোনো code/metadata/design পরিবর্তন করার আগে PROJECT_RULES.md মেনে নির্দিষ্ট অনুমতি নেওয়া।

### Phase 5 — Documentation ও session handoff
- [ ] প্রতিটি কাজের পর এই handoff-এ তারিখ, কী পরীক্ষা/পরিবর্তন হয়েছে, evidence, ফলাফল, unresolved items এবং next action যোগ করা।
- [ ] README-র current status সংক্ষিপ্তভাবে আপডেট করা।
- [ ] পরবর্তী নতুন chat-এ কাজ শুরুর আগে README, PROJECT_HANDOFF এবং প্রয়োজনমতো 404/SEO audit পুনরায় পড়া।
- [ ] একই তথ্য ব্যবহারকারীকে পুনরায় জিজ্ঞাসা করার আগে repository ও আগের প্রমাণ খুঁজে দেখা।

### কাজের অগ্রাধিকার
1. Hosting / DNS / Redirect live verification.
2. Search Console recrawl ও canonical status review.
3. Spaceship purchase history থেকে বাকি domain তথ্য নিশ্চিত করা.
4. পূর্ণাঙ্গ SEO/site crawl এবং findings triage.
5. প্রতিটি ধাপের documentation update.

**বর্তমান অবস্থা:** roadmap তৈরি করা হয়েছে; এই roadmap-এর কোনো নতুন verification বা configuration কাজ এই নথি update করার সময় করা হয়নি। Website source code, Cloudflare settings, DNS records বা redirect rule-এ কোনো নতুন পরিবর্তন করা হয়নি।


## 9. AdSense Low Value Content source audit — 29 November 2026

- A read-only source audit was completed against `main`, using the repository sitemap, project rules, homepage, shared footer, contact/privacy pages, and representative pages across the major tool/content clusters.
- Detailed findings are saved in [`docs/ADSENSE_LOW_VALUE_CONTENT_AUDIT_2026-11-29.md`](ADSENSE_LOW_VALUE_CONTENT_AUDIT_2026-11-29.md).
- Highest-priority source findings:
  1. Fifteen sampled Number-to-Words satellite pages contain about 141–186 visible words and use near-identical section structures.
  2. Seventeen sampled percentage calculator pages contain about 274–344 visible words and repeat the same five-section template; page-specific examples, formulas and edge cases need verification.
  3. `text-counter.html` has repetitive, awkward keyword-focused copy.
  4. Homepage guides and About section are brief; About section is generic.
  5. Homepage `index.html` sends AI Assistant prompts to `https://deepseek-api.bank8420.workers.dev`, but the current Privacy Policy source does not mention DeepSeek/AI Assistant. Verify Worker/provider data handling before drafting a disclosure.
  6. `currency-converter.html` starts in loading states; live API success/failure requires browser testing.
  7. `contact.html` and `privacy-policy.html` exist; no standalone About or Terms page was found at the checked paths. Homepage has an About section.
- Correction: current `age.html` source does include an advanced past/future calculation date and an FAQ answer confirming it; the earlier suspected contradiction is not supported by current source.
- The audit is a representative source sample, not a line-by-line review of all 108 sitemap URLs or a browser runtime test. No claim is made that these items are Google's confirmed reason for rejection.
- **Changes made:** documentation only. Created the audit report in the repository (commit `7c975ceaf3af8df5fdf958447c64b12cb17b1d1c`). No website code, CSS, JavaScript, assets, design, Hero/Banner, Header, Navigation, DNS, redirects, canonicals, or deployment settings were changed.
- **AdSense:** no review request submitted. The Dashboard was not accessed; Low value content status is based on the owner's supplied screenshot summary.
- **Next:** complete source-level review of remaining tool families and runtime checks; prepare exact file-by-file remediation proposal. Follow `PROJECT_RULES.md` and `docs/APPROVED_SITE_BASELINE.md`: tracked website files require specific owner approval before modification.

- Follow-up targeted source inspection added to the audit report: Text Counter's exact whitespace/sentence/paragraph/reading-time rules; Savings Calculator's effective annual-to-monthly rate and end-of-month contribution convention; BMR's Mifflin–St Jeor equations and caveats; Currency Converter's ExchangeRate-API latest-rate request and Frankfurter historical source; Indian Number-to-Words input constraints. No runtime test or application-file change was performed.

- Fresh public text fetch added to the audit: homepage confirms seven short guides and a generic About section; Text Counter confirms the awkward “character sentence” keyword phrase and no visible FAQ; Currency Converter's crawler snapshot shows initial loading labels, which do not prove JavaScript/API failure. Public Privacy Policy fetch was unavailable in this viewer; repository source remains the evidence. No browser interaction test was performed.

## 2026-11-29 — Google AdSense / Search policy-led work

- Owner explicitly authorized broad website improvements, with Hero Banner, Header and Navigation kept unchanged.
- Before each problem fix, review the relevant official Google Search Central, AdSense Help and Publisher Policies guidance. Record research, decision, changed files, validation and rollback in `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md` after each work batch.
- Read the research/change log before continuing this work. It includes official references, the 33-page temporary noindex decision, Text Counter improvements, About/AI Assistant changes, Privacy Policy disclosure, validation limits and next work queue.
- Current work is on `fix/adsense-content-quality-nov-2026`; PR #391: https://github.com/barsulkhan/InfoJano/pull/391
- PR #391 was open and GitHub reported `mergeable: false` at the last check. Do not force merge. Production deployment and Google Search/AdSense review are not verified.
- The main English Number-to-Words and Percentage pages remain indexable. 33 satellite pages remain in source but have noindex and are omitted from both sitemaps; do not describe them as deleted.
- Homepage AI Assistant prompt submission has been paused because the prior external Worker/provider and retention practices could not be verified. Do not re-enable until security, provider, data handling and privacy disclosures are checked.
- Static source checks are not browser/runtime tests. Clearly state what has and has not been tested.

## 2026-11-29 — AdSense remediation merged

- PR #391 successfully squash-merged to `main`: https://github.com/barsulkhan/InfoJano/pull/391
- Merge commit: `ce4caa63e0b6df26f99f2b042f8ad312d28a8c3a`.
- Official policy research, file-by-file work log, validation limits and next tasks: `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md`.
- Post-merge source verification: homepage AI Worker endpoint absent and paused notice present; Text Counter FAQ/Unicode count present; Privacy Policy AI disclosure present; both main English calculators remain indexable; 33 satellite URLs absent from both sitemaps.
- Hero Banner/Header/Navigation were preserved.
- Production deployment is not verified; no workflow runs were returned for the merge commit. Do not claim live deployment, Google recrawl or AdSense approval without evidence.
- Continue only after reviewing the research/change log and official Google guidance relevant to the next issue. Save each completed batch in both this handoff and the research/change log.

## 2026-11-29 — Privacy research and live deployment discrepancy

- Reviewed additional official Google privacy guidance: AdSense Required Content, Publisher Policies Privacy Disclosures and Google's partner-site data use disclosure. Full links and notes are in `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md`.
- Source check: Privacy Policy contains AdSense/cookie/vendor disclosures and Ads Settings/Google partner-site links; `site-footer.js` adds a privacy-settings revocation link via Google Privacy & Messaging; `ads.txt` contains the Google publisher record; `robots.txt` references the XML sitemap.
- Public web retrieval after merge still showed the older homepage/About/AI widget and Text Counter text, while GitHub main has the new source. Cause could be deployment delay or crawler/cache behavior; not established. Production is not confirmed live.
- Next: confirm GitHub Pages deployment source/status, then browser/fresh-HTTP test the live homepage, Text Counter, Privacy Policy, sitemaps and privacy revocation control. Verify consent/ads.txt status with actual account/browser evidence.


## 2026-11-29 — First five AdSense/deployment verification checks

- Repository is public, default branch is `main`, and GitHub Pages is enabled. No repository-authored Pages deploy workflow exists; GitHub's dynamic Pages build/deployment run #3471 (ID `46220311881`) for commit `6e801e43ca782bd8f136513788b23dec6ac1540e` was **pending** when checked. The connector did not expose the Pages settings endpoint, so the exact publishing source/branch/folder is still unknown.
- Public live fetch still returned old homepage About/AI prompt UI and old Text Counter keyword paragraph; main source has the newer content. Production is not verified live.
- `site-footer.js` uses Google's documented `CONSENT_API_READY` callback and `showRevocationMessage()`; source pattern matches Google's API docs, but no real browser/region/account test was run. This method is documented for EU consent revocation and should not be assumed to cover all regional privacy choices.
- `ads.txt` has `google.com, pub-2908196513377151, DIRECT, f08c47fec0942fa0`, matching the `ca-pub-2908196513377151` script ID in source. Owner's AdSense account and Google crawler's Authorized status were not available to inspect.
- Static review only: Number-to-Words, Percentage, Currency Converter, Savings (`savings.html`) and BMR landing page. Currency uses ExchangeRate-API/Frankfurter; savings source includes validation/future-value logic; `bmr-calculator.html` links to `bmi.html?tool=bmr` rather than hosting its own calculator. No runtime/browser test is claimed.
- No website files or protected Hero Banner/Header/Navigation were changed in this batch. Full evidence and official links are in `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md`.
- Next: recheck Pages run and live propagation; execute browser-based numeric/API/consent tests; verify AdSense Sites and ads.txt status from owner account evidence.


- Deployment queue recheck: Pages run for commit `6e801e43ca782bd8f136513788b23dec6ac1540e` completed as **cancelled**; subsequent documentation runs for `e9c4fcdd4b8f4e78a589633618f92f98566986a3` (pending) and `083121c763d4f41dcc71c94e8362f30aedea92e9` (queued) were not successful/complete at the latest check. Several adjacent runs were cancelled. Production must remain marked unverified until the newest Pages run succeeds and the live site is re-fetched. See research log for run links.


## 29 November 2026 — AdSense approval readiness audit

- Read the new report `docs/ADSENSE_APPROVAL_READINESS_AUDIT_2026-11-29.md` before further AdSense work.
- Important: live homepage extraction still exposed an active-looking AI prompt/model UI, while current GitHub `main/index.html` contains the paused-AI notice. Treat production parity as unverified until the latest Pages deployment succeeds and the live page is re-fetched. Do not assume the old form sends prompts.
- Keep the main calculator/tool pages accessible. The existing 33 near-duplicate satellite pages remain reversible noindex pages; do not delete them or disable core tools for page-count reduction.
- Next: verify latest Pages deployment; inspect the owner's AdSense Sites/Policy Center and ads.txt authorization; inspect Privacy & messaging CMP settings and test consent/revocation for relevant regions; then perform page-by-page functional and unique-help-content QA.
- No source, SEO, sitemap, DNS, redirect, hosting, or AdSense account changes in this audit. Hero Banner, Header, and Navigation untouched. No browser/CMP/account/deployment verification claimed.


## 29 November 2026 — Live propagation recheck

- Fresh public retrieval now confirms the updated homepage About text and paused-AI notice are live; the old AI prompt/model UI is absent from the retrieved homepage text.
- Fresh public retrieval of `text-counter.html` confirms the revised explanation, character-count rules and FAQ are live. These are text-fetch checks, not browser interaction tests.
- The live Privacy Policy page is retrievable and includes the 29 Nov 2026 revision, AdSense/third-party disclosures and AI pause disclosure.
- Read-only `main` source checks: `ads.txt` contains the expected Google publisher line; `robots.txt` allows crawling and points to `sitemap.xml`; `sitemap.xml` contains 75 URL entries. Public retrieval of those three text resources failed in the available web reader, so live HTTP status and Google crawler recognition are not verified.
- `index.html` loads `site-footer.js`; source creates a Privacy and cookie settings link using Google's consent-revocation callback. No real browser click, regional CMP test or AdSense dashboard check was possible.
- Live content parity is observed for the homepage and Text Counter. The connected GitHub actions did not expose definitive Pages run details or the publishing source, so no specific successful deployment run is claimed.
- No website files, core tools, Hero Banner, Header, Navigation, DNS, redirects, hosting or AdSense settings were changed. Documentation only.
- Next: inspect the owner's AdSense Sites/Policy Center and ads.txt authorization evidence; run real-browser consent/revocation checks for applicable regions; continue page-by-page tool and unique-content QA.


## 29 November 2026 — Search Console old-domain investigation

- The InfoJano SEO project is connected to the correct `sc-domain:infojano.com` property. The connected Google account also lists a separate URL-prefix property `https://barsulkhan.github.io/InfoJano/` plus a separate USAJIO GitHub Pages property.
- Search Console data for `sc-domain:infojano.com` (2026-10-30 to 2026-11-26): 68 page URLs, 7,465 impressions and 17 clicks. The homepage itself had 6 impressions and 1 click. The report is not empty.
- URL Inspection: homepage and Text Counter are both Submitted and indexed; page fetch succeeded; Google-selected canonical matches the declared `infojano.com` canonical on each.
- GitHub repo `CNAME` contains `infojano.com`. The old GitHub Pages property remains a separate Search Console property and is not included in the `infojano.com` Domain property.
- The connected inspection action could not inspect old GitHub Pages URLs while the project is bound to `sc-domain:infojano.com`; no property binding was changed. Old property index inventory and live redirect behavior therefore remain unverified.
- Likely explanation: property selector confusion between the current domain property and the retained old GitHub Pages URL-prefix property. This is distinct from whether Google Search results themselves still show the old host.
- No Search Console settings, website files, DNS, redirects or hosting settings were changed. See `docs/ADSENSE_RESEARCH_AND_CHANGELOG.md` for detailed evidence and Google references.
- Next: inspect the old GitHub Pages property directly and, if the user has a Google result that opens the old host, inspect its exact query/result URL before changing redirects or removing properties.


## 9. 29 November 2026 — live homepage / paused AI state recheck

### Purpose
Recheck the AdSense audit's previously noted live/source mismatch without changing site code or deployment settings.

### What was checked
- Opened the public homepage `https://infojano.com/` through a fresh web page fetch.
- The extracted live page contains the heading **“AI Assistant temporarily unavailable”** and the notice that prompts are not currently sent to an AI provider (visible in the page extraction near the end of the page).
- Fetched the current `main` branch `index.html`; its paused-AI notice matches the live extracted text. Current file blob SHA: `ee42363975c01a316cf4253805e07c70e0fb9ee3`.
- The homepage extraction still includes the string “No matching tool found” in the text output. Current source places it inside `#noResults.card.hide`; the text extraction alone does not prove that visitors see it.
- Tried to open `ads.txt`, `robots.txt`, `sitemap.xml`, `tools.html`, and `www.infojano.com` through the same reader; those fetches were not accessible, so no live HTTP status, redirect header, or file-body conclusion is recorded for them.

### Result
- **Previous AI UI/source mismatch: no longer observed in this check.** The public homepage extraction and current `main/index.html` agree that the AI Assistant is paused.
- This is a text-extraction check, not a real-browser interaction test. It does not prove deployment provenance, form behavior beyond the published notice, or that every cache/region serves identical content.
- No source, asset, configuration, DNS, redirect, hosting, AdSense, or deployment setting was changed. No commit/deploy was performed.

### Next safe steps
1. If a full release-level confirmation is needed, inspect the latest GitHub Pages deployment in the owner's GitHub UI and compare its published commit with the current `main` commit.
2. Verify `ads.txt`, `robots.txt`, `sitemap.xml`, `/tools.html` redirect and `www` canonical/redirect behavior with a real browser or independent HTTP-header test; do not infer their status from this reader's access failure.
3. Keep the AI feature paused until the external provider, security, privacy, and data-handling checks are complete.

## 10. 29 November 2026 — consolidated site / SEO / AdSense readiness recheck

- Fresh 50-page crawl completed: all 50 pages returned HTTP 200, were indexable and present in sitemap; zero missing titles, zero missing image alt text, and no reported broken links/canonical conflicts/duplicate metadata/thin-content issues. Only issue: crawl page cap, with 77 discovered URLs left uncrawled. Two pages had one internal link (currency-converter.html, url-toolkit.html); url-toolkit.html returned in 230 ms.
- Sitemap source contains 75 HTTPS infojano.com URLs. Source ads.txt seller record matches publisher ID pub-2908196513377151; robots.txt allows crawling and points to the sitemap; root CNAME is infojano.com. Live delivery of these three text files was not independently verified because the page reader could not fetch them.
- Fresh live homepage fetch succeeds and the paused-AI notice matches current main/index.html. Text extraction includes a “No matching tool found” string, but source places it in hidden #noResults.card.hide; real-browser visibility is unverified.
- Direct reader could not fetch www.infojano.com or /tools.html; therefore current redirect headers/status are not independently verified. Existing Cloudflare dashboard/screenshot evidence remains the only confirmation until a real HTTP test is performed.
- Search Console selected property remains sc-domain:infojano.com. Ten old-host canonical conflicts persist despite successful fetch and allowed indexing. Homepage/contact/privacy/discount-pt-br/percentage/number-to-words/qr-maker are indexed; About is unknown to Google; image-compressor and image-resizer are crawled but not indexed.
- Final GSC daily data available through 26 Nov: impressions dropped from 1,147 (18 Nov) to 3 (25 Nov) and 0 (26 Nov); the last ~3 days may be incomplete. Brazil 28-day row: 3,796 impressions / 1 click; India: 1,070 / 5. Cause is not established.
- AdSense account-side Sites/Policy Center, ads.txt authorization and CMP settings remain unverified. Lighthouse attempt returned INSUFFICIENT_CREDITS; no scores or Core Web Vitals are available.
- No website code, DNS, Cloudflare, hosting, redirect, AdSense or deployment settings changed. Only documentation was updated. Full evidence and remaining steps are in the AdSense readiness audit (docs/ADSENSE_APPROVAL_READINESS_AUDIT_2026-11-29.md).

## 29 November 2026 — Search Console freshness and legacy-host audit

### Search Console freshness
- Rechecked the connected Google account and project binding: InfoJano remains correctly bound to `sc-domain:infojano.com`; permission is `siteOwner`; reconnect is not required; API is enabled. The old `https://barsulkhan.github.io/InfoJano/` URL-prefix property is separate and is not the selected InfoJano property.
- Fresh final-state Performance query for 2026-11-20 through 2026-11-26 returned:
  - Nov 20: 832 impressions, 0 clicks
  - Nov 21: 498 impressions, 1 click
  - Nov 22: 396 impressions, 2 clicks
  - Nov 23: 352 impressions, 1 click
  - Nov 24: 200 impressions, 0 clicks
  - Nov 25: 3 impressions, 0 clicks
  - Nov 26: 0 impressions, 0 clicks
- The OpenSEO/GSC connector explicitly warns that the last ~3 days may be incomplete. Google Search Console's official Performance help says collected data is usually available after 2–3 days and the newest data can be preliminary. Therefore a report ending on Nov 26 when checked on Nov 29 is consistent with normal reporting lag; it is not by itself evidence of a site outage or deindexing.
- Important separate signal: impressions fell sharply from Nov 20–24 to Nov 25–26. This may be a real search visibility change, but the latest two dates are also within the incomplete-data window. Do not claim the cause until later finalized data and query/page/device/country breakdowns are checked.
- Google URL Inspection confirms crawling is still happening on some affected pages: e.g. business-days-calculator crawled Nov 27 22:10 UTC; qr-choice Nov 27 21:18 UTC; days-between-dates Nov 27 21:41 UTC; passport-id-photo-resizer Nov 26 10:39 UTC. These pages fetched successfully, robots allowed, indexing allowed.

### Legacy GitHub Pages host / canonical conflict
- Re-inspected 10 known canonical-conflict URLs in two batches. All 10 still report `Duplicate, Google chose different canonical than user`; Google-selected canonical is the corresponding `https://barsulkhan.github.io/InfoJano/<page>`, while declared canonical is `https://infojano.com/<page>`.
- Sample exact current results: `business-days-calculator.html` last crawled Nov 27; `qr-choice.html` last crawled Nov 27; `days-between-dates-calculator.html` last crawled Nov 27; `passport-id-photo-resizer.html` last crawled Nov 26. Other affected pages include savings, resize-image-to-pixels, resize-image-by-percentage, social-media-image-resizer, print-document-image-resizer and date-duration-calculator.
- All inspected current-domain pages fetched successfully, with robots allowed and indexing allowed. The user-declared canonicals are on infojano.com. Google's selected canonical remains old-host for these pages, so this is an actual host-consolidation/canonical-selection problem, not merely a Search Console property-selection confusion.
- Correct the previous handoff's overconfident wording: GitHub's official custom-domain docs describe custom-domain setup and automatic redirects between configured apex/www variants; they do NOT establish that every project-site `github.io/InfoJano/<path>` URL automatically redirects to the custom domain. The old project-host path's current HTTP redirect behavior is still unverified here. Do not claim it redirects unless a real HTTP Location/status test or direct old-property inspection proves it.
- The connected project cannot inspect old-host URLs while bound to `sc-domain:infojano.com`; the old URL-prefix property is listed as siteOwner but its URL Inspection status has not yet been queried. Do not change the existing project binding. If needed, use a separate diagnostic project/property binding to inspect the old URL-prefix property.
- Repository search also found old-host URLs hard-coded in app/wrapper build sources: `desktop-app/main.cjs`, `desktop-app/README.md`, `android/app/build.gradle`, `.github/workflows/build-age-apk.yml`, `.github/workflows/build-tool-apks.yml`, and `.github/workflows/build-desktop-apps.yml`. These can make the desktop/Android wrappers open the old host. They are not proof that normal web navigation uses the old host. Do not change these without a separate explicit scope because they affect app builds/navigation.
- GitHub code search for `audio` and `mp3` in the repository returned no results. If “audio” means a specific file, page, or app behavior, identify the exact URL or observed item before drawing a conclusion; no audio asset/source was located in this search.

### Documentation / change control
- No website source, canonical, sitemap, DNS, Cloudflare rule, GitHub Pages setting, app wrapper or hosting configuration was changed in this investigation.
- This entry records the current evidence and limits only. It does not claim a redirect fix, indexing recovery, ranking recovery, or AdSense approval.

### Next actions
1. Wait until at least Nov 29–30 finalized Performance data is available; then compare the full time series and page/query/device/country breakdown to identify whether the sharp impressions drop persisted.
2. Inspect the old GitHub Pages URL-prefix property in a separate diagnostic project without changing the existing InfoJano project binding. Inspect homepage plus representative old-host paths and capture status, last crawl and Google canonical.
3. Perform a direct HTTP test for old-host homepage and affected paths, recording each redirect status, Location header and final URL. If the old host serves duplicate pages instead of redirecting, prepare a narrow and technically supported consolidation plan; do not assume a GitHub Pages `_redirects` file works.
4. Audit internal links and generated app/wrapper URLs separately. Only change app wrapper URLs after explicit approval for the exact files and expected app effect.
5. Clarify the user's reference to “audio” with the exact URL/page/file or screenshot if it means something other than old-host URLs appearing in Google.
6. Continue adding a dated evidence/results/next-actions entry to this handoff after each completed investigation or work batch.



## 9. Fresh follow-up — 30 November 2026

### SEO metadata review (read-only baseline; proposed change in Draft PR #405)
- Rechecked `percentage-pt-br.html`, `discount-pt-br.html`, and `image-resizer.html` on `main`.
- `percentage-pt-br.html` remains intentionally `noindex,follow`; this directive was preserved. Its search description was generic/repetitive relative to the page's actual percentage, increase and reduction guidance.
- `discount-pt-br.html` already had a concise main description, but its Open Graph and Twitter descriptions were longer and repetitive. Draft PR #405 aligns those social descriptions with the page's actual discount/economy/final-price purpose.
- `image-resizer.html` title/description were already concise and feature-accurate (exact pixels, presets, DPI and local processing); no change proposed.
- PR #405 is Draft/Open and unmerged. It changes only the two Portuguese calculator HTML files. No runtime test or deployment was performed.

### Search Console opportunity check (30 Nov; connected property `sc-domain:infojano.com`)
- Window: 30 Oct–27 Nov 2026 (Pacific Time, per Search Console).
- `percentage-pt-br.html`: 2,076 impressions, 0 clicks, average position 9.32.
- `discount-pt-br.html`: 1,720 impressions, 1 click, CTR 0.058%, average position 8.35.
- Other pages with at least 20 impressions and average position 4–20 included `repeated-percentage-change-calculator.html` (40 impressions, position 13.95), `percentage-increase-calculator.html` (35, position 16.37), `number-to-words-uppercase.html` (34, position 8.0), and `bengali-number-to-words.html` (23, position 14.83). These are candidates for query-level inspection, not automatic edit instructions.
- Opportunity join returned zero GA4 organic landing-page rows; scoring is unavailable. Do not treat these results as a complete business-value ranking.

### Latest crawl issue check
- Audit `d75d0eb8-bc75-41d8-a9fe-3b5a5d2638a1` completed 29 Nov: 50 pages crawled; 76 discovered URLs not crawled due to page limit.
- Only reported issues: crawl-page-limit warning and the intentional `noindex,follow` on `percentage-pt-br.html`. The noindex is not a defect under the documented 33-page satellite policy.

### Remaining priorities (inspection/approval required)
1. Verify live homepage deployment matches the paused-AI state in `main/index.html`; the 29 Nov readiness audit recorded a live/source mismatch. No deployment settings changed in this session.
2. Verify Cloudflare `/tools.html` 301 response headers, www/apex HTTPS behavior and unrelated nonexistent-path 404 behavior; screenshots alone do not prove headers.
3. Reinspect the 10 Google-selected legacy GitHub Pages canonicals; current canonical tags alone have not resolved the host consolidation signal. Old-host redirect behavior remains unverified.
4. Inspect AdSense account review/Policy Center, ads.txt recognition and Privacy & Messaging CMP status; no account-side evidence is available from repository source.
5. Prioritize privacy disclosure review for the paused AI assistant before any reactivation; verify the Worker/provider data flow before describing retention or processing details.
6. Continue a page-specific functional/content review of PDF-to-JPG, text-counter, currency converter, and thin/templated satellite groups. Do not bulk-edit or remove pages without exact approval.
7. Test PDF-to-JPG with known-good, malformed and password-protected fixtures on Android and desktop before considering Draft PR #351/#352.

No website code, design, navigation, DNS, redirect, AdSense, deployment, or hosting setting was changed during this follow-up.


## 9. 3 December 2026 — Experimental homepage redesign

- Owner explicitly requested preserving the current homepage before trying a new visual design based on the supplied `InfoJano Homepage Design.pdf` and the generated concept.
- Current source commit used: `9b754f590cbad29030ecf9f952e63a11a167981a`.
- Created safety branch `backup/original-homepage` and experiment branch `redesign/infojano-homepage` from that same source commit.
- Experimental homepage commit: `15d8fe4e11d2312f0b266ed775877bf38f9e139c`. Only `index.html` was changed in the implementation commit; tracker documentation was then added on the experiment branch.
- The experiment keeps all 26 existing popular-tool cards, their current destinations, search/filter hooks, guides, About section, SEO tool links, paused-AI notice and footer script. It adds a pastel blue/lavender visual layer, hero preview illustrations and featured links to existing tools.
- Source assertions: 26 cards preserved, required existing anchors found, no duplicate IDs. Full HTML/CSS validation, functional browser QA, mobile/desktop visual QA and deployment preview are not yet verified.
- `main` was not edited; no merge or production deployment was performed. If rejected, continue using `main`; no rollback of main is needed. Backup branch remains available.
- Detailed tracker: `project-notes/tools/homepage-redesign/README.md`.
- Draft PR #412 is open and unmerged: https://github.com/barsulkhan/InfoJano/pull/412. Branch comparison confirms 6 commits ahead of main and only `index.html` plus three tracking documents changed; `backup/original-homepage` and `main` compare identical. Global footer QA run #561 (ID 47057024272) completed successfully; Build InfoJano Tool APKs run #1248 (ID 47057024224) was still in progress at the last check. These workflows do not provide a rendered homepage preview. Static checks also confirmed balanced style/script tags and CSS braces, no duplicate IDs, and valid featured-tool page destinations. No browser QA or production preview is confirmed.
- Next: provide the PR review link, find a safe rendered preview/browser QA path, and obtain owner's explicit approval before any merge/deployment.


## 10. 3 December 2026 — Homepage rebuild against Claude Artifact
- Owner supplied `Main.dc.html` and `README.md` exported from a Claude Artifact and instructed that the homepage be rebuilt to match that visual reference.
- Current source inspected: `main/index.html`; the previous redesign had been merged but did not faithfully reproduce the supplied artifact.
- A new isolated branch, `redesign/claude-artifact-homepage`, was created from current `main`. The rebuild changes only the homepage and its tracking documentation.
- Design implementation follows the artifact's Inter / Instrument Serif typography, blue grid hero, floating tool-preview composition, popular-tool chips and ticker, featured tool cards, three-step panel, pastel guide-card headers, About banner and multi-column footer.
- Existing 26 tool cards and distinct destinations, search/filter JavaScript, tool panel, SEO tool links, guide content, About copy, analytics/SEO metadata, paused-AI notice and shared footer script are retained.
- Static source verification: 26 tool cards; 26 distinct tool destinations; no duplicate IDs; required homepage sections and search/tool-panel hooks remain. This is source-level validation only; no real-browser desktop/mobile visual QA has been completed.
- No deployment, DNS, Cloudflare, GitHub Pages settings or non-homepage tool pages were changed. The new branch is not live.
- Next: review the PR diff, run available CI/static checks and arrange a real-browser preview. Obtain final owner approval before merge/deployment if the owner requests another visual review.



## 2026-12-11 — Tool-family documentation handoff

- Reconciled the earlier PR #392 documentation on a fresh branch based on current `main`, rather than merging its stale branch history.
- The historical plan and 33-page static comparison are retained as standalone documents: `docs/TOOL_FAMILY_CONSOLIDATION_PLAN_2026-11-29.md` and `docs/TOOL_FAMILY_PAGE_COMPARISON_2026-11-29.md`.
- The 29 November findings are source-review snapshots only. They do not establish today's live noindex directives, Google indexing state, runtime parity, or AdSense outcome; verify those independently before any implementation decision.
- This handoff updates documentation only. No website HTML/CSS/JavaScript, calculator logic, assets, sitemap, navigation, Header, Hero Banner, configuration, or deployment settings were changed.
- Preserve all satellite pages and their direct URLs unless the owner separately approves exact page-level changes. Any future code work must name the exact files and behavior and pass relevant browser regression tests.
