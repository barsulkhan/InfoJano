# InfoJano — কাজের হ্যান্ডঅফ ও পরবর্তী চ্যাটের নোট

**শেষ আপডেট:** 2026-11-29  
**রিপোজিটরি:** https://github.com/barsulkhan/InfoJano  
**লাইভ সাইট:** https://infojano.com

এই নথি নতুন চ্যাটে কাজ চালিয়ে যাওয়ার জন্য স্থায়ী হ্যান্ডঅফ। নতুন চ্যাটে প্রথমে এই ফাইল, `PROJECT_RULES.md`, এবং নিচে উল্লেখ করা PR/অডিট আবার খুলে বর্তমান অবস্থা যাচাই করতে হবে। এই নথির স্ট্যাটাসগুলো 2026-11-29-এ দেখা অবস্থার ভিত্তিতে; নতুন চ্যাটে এগুলো পুনরায় যাচাই করতে হবে।

## 1. ব্যবহারকারীর নির্ধারিত কাজের সূচি

এই ক্রমেই কাজ করতে হবে:

1. **টুল পেজের মান উন্নত করা:** প্রতিটি টুলে বাস্তব উদাহরণ, ধাপে ধাপে ব্যবহার, ফলাফলের ব্যাখ্যা, সীমাবদ্ধতা ও নির্দিষ্ট ব্যবহারের ক্ষেত্র যোগ/যাচাই।
2. **নিজস্ব বিস্তারিত গাইড তৈরি:** সংজ্ঞা বা সাধারণ FAQ নয়; ব্যবহারকারীর বাস্তব সমস্যা সমাধানের পরীক্ষিত নির্দেশিকা।
3. **Privacy Policy যাচাই:** সাইটে বাস্তবে কোন ডেটা যায়, কোন analytics/third-party service চালু, consent কীভাবে কাজ করে—প্রমাণসহ যাচাই করে তারপর নীতি সংশোধন।
4. **হোমপেজের তথ্য উন্নত করা:** সংক্ষিপ্ত গাইডকে কার্যকর গাইড করা এবং গুরুত্বপূর্ণ টুলের বিশেষ সুবিধা ও সীমাবদ্ধতা স্পষ্ট করা।
5. **Google Search উপস্থিতি:** গুরুত্বপূর্ণ পেজ index হচ্ছে কি না এবং বাস্তব organic traffic আসছে কি না পর্যবেক্ষণ।
6. **সবশেষে AdSense সিদ্ধান্ত:** কনটেন্ট, গোপনীয়তা, কার্যকারিতা ও QA শেষ না করে রিভিউ পাঠানোর সুপারিশ নয়।

## 2. সম্পন্ন কাজ

### PR #400 — MERGED
- URL: https://github.com/barsulkhan/InfoJano/pull/400
- ১৩টি অনুমোদিত HTML পেজে ব্যবহারিক কনটেন্ট, FAQ ও প্রাসঙ্গিক internal link উন্নত করা হয়েছে।
- কোনো CSS/JS, calculator logic, protected workflow বা configuration পরিবর্তন করা হয়নি।
- Pre-merge QA সফল: Global Footer QA, Tool Regression Browser Tests, Social QR Browser Tests, APK build।
- Merge commit: `3d3c27865bde7e19ed47c92fd91c50d621d21309`
- Merge-এর পর GitHub Pages deployment workflow স্বয়ংক্রিয়ভাবে শুরু হয়েছিল; বর্তমান live deployment status নতুন চ্যাটে যাচাই করতে হবে।

### PR #401 — OPEN, NOT MERGED
- URL: https://github.com/barsulkhan/InfoJano/pull/401
- Branch: `adsense-content-quality-batch-2026-11-29`
- সর্বশেষ দেখা head: `17dcc7a0a0df77899b275fc75703e68dbcb0dd2b`
- সর্বশেষ দেখা: ১২টি HTML ফাইল, ১৮৬ additions, ৫ deletions; mergeable=true।
- ফাইল: `barcode-scanner-online.html`, `discount-pt-br.html`, `document-studio.html`, `extract-pdf-pages.html`, `gst-calculator.html`, `image-to-pdf.html`, `index.html`, `qr-choice.html`, `qr-scanner.html`, `savings.html`, `social-qr-maker.html`, `unit-converter.html`।
- কনটেন্টে barcode scan ব্যাখ্যা/সতর্কতা, discount comparison, document export guidance, PDF page selection guidance, GST worked example, image-to-PDF page order/OCR সীমা, homepage About, QR choice/safety, savings projection, unit conversion examples রয়েছে।
- আগের একটি commit-এ Portuguese discount page-এর FAQ markup ভুল ছিল; পরে সংশোধন করা হয়েছে।
- সর্বশেষ head-এ ১২টি ফাইলে basic opening/closing tag count check-এ html/head/body/main/section/article/div/h1/h2/h3/script/style mismatch পাওয়া যায়নি। এটি পূর্ণ HTML/browser validation নয়।
- সর্বশেষ head-এর Global Footer QA ও Social QR Browser Tests সফল।
- সর্বশেষ APK build run `46286821776` তখনও in_progress ছিল; নতুন চ্যাটে ফলাফল যাচাই করতে হবে।
- PR #401 এখনও মার্জ বা deploy করা হয়নি।

### PR #402 — OPEN, NOT MERGED
- URL: https://github.com/barsulkhan/InfoJano/pull/402
- Branch: `adsense-content-value-review-2026-11-29`
- Head: `05abc816e042d5b0d528af8522a4a6c7801838b1`
- ৪টি HTML ফাইল, ৫৭ additions, ০ deletions: `index.html`, `qr-choice.html`, `savings.html`, `unit-converter.html`।
- PR #401-এর সঙ্গে এই চারটি ফাইলের পরিবর্তন overlap করে। **দুটো PR আলাদা করে merge করা যাবে না।** PR #401-এ বর্তমানে ওই কনটেন্টগুলোও অন্তর্ভুক্ত আছে; তাই PR #402-কে duplicate হিসেবে বিবেচনা করে GitHub status ও diff পুনরায় যাচাই করতে হবে। ব্যবহারকারীর অনুমতি ছাড়া close/merge নয়।
- PR #402-এর Global Footer QA ও APK Build আগের যাচাইয়ে সফল হয়েছিল; নতুন চ্যাটে status পুনরায় দেখুন।
- PR #402 merge/deploy হয়নি।

## 3. SEO অডিট ও Search Console

- OpenSEO project ID: `d8497570-0240-49de-b0aa-6e6c14a80f9e`
- আগের audit ID: `a652e609-dcf4-4929-9c5d-59e7ca202ad6`
- নতুন audit ID: `706e744a-f1ec-41a9-9dc1-72c119896ce7`
- নতুন audit-এ ৫০টি পেজ পরীক্ষা হয়েছে; রিপোর্টে ওই ৫০টির মধ্যে broken link, missing title, duplicate metadata বা canonical conflict পাওয়া যায়নি।
- আরও ৭৭টি discovered URL পেজ-সীমার কারণে crawl হয়নি। তাই পুরো সাইটকে ত্রুটিমুক্ত বলা যাবে না।
- Lighthouse audit credits না থাকায় Lighthouse/CWV score পাওয়া যায়নি।
- GSC property: `sc-domain:infojano.com`।
- ১০টি URL inspection-এর মধ্যে ৮টি indexed এবং canonical মিলেছে; Image Compressor/Resizer তখন “Crawled — currently not indexed” ছিল, fetch/canonical ঠিক ছিল।
- Nov 18–24 impressions কমার লক্ষণ দেখা গিয়েছিল; কারণ নিশ্চিত নয়, সাম্প্রতিক ডেটা অসম্পূর্ণ হতে পারে।
- নতুন চ্যাটে OpenSEO audit status/issues/pages, GSC performance/indexing এবং ৭৭টি uncrawled URL-এর অগ্রাধিকার আবার যাচাই করুন।

## 4. এখনও বাকি / যাচাই করতে হবে

### অগ্রাধিকার ১ — PR ও কোড QA
- [ ] PR #401-এর সর্বশেষ APK build `46286821776` শেষ হয়েছে কি না এবং conclusion যাচাই।
- [ ] PR #401-এর সর্বশেষ head-এ সব workflow status আবার যাচাই; কোনো failure থাকলে logs পড়া।
- [ ] PR #401-এর ১২টি HTML ফাইলে browser-level/HTML validator QA; basic tag count শুধু প্রাথমিক check।
- [ ] Image-to-PDF, Savings, Social QR, Document Studio-র নতুন কনটেন্টের অবস্থান, heading hierarchy ও closing markup আলাদাভাবে যাচাই।
- [ ] PR #402-এর overlap নিশ্চিত করে duplicate PR-এর উপযুক্ত পরবর্তী পদক্ষেপ সুপারিশ; ব্যবহারকারীর অনুমতি ছাড়া PR close/merge নয়।
- [ ] PR #401-এর diff-এ কেবল অনুমোদিত content-only scope আছে কি না নিশ্চিত করা।
- [ ] ব্যবহারকারী অনুমোদন না দেওয়া পর্যন্ত PR #401/#402 merge বা deploy নয়।

### অগ্রাধিকার ২ — টুল পেজ ও গাইড
- [ ] বাকি low-value/short-content candidate পেজগুলো নতুন করে audit করে তালিকা করা।
- [ ] প্রতিটি টুলে বাস্তব উদাহরণ, input validation-এর ব্যাখ্যা, result interpretation, limitations, intended use ও safety guidance যাচাই।
- [ ] একই ধরনের FAQ বা keyword-stuffing না বাড়িয়ে অনন্য, ব্যবহারিক সহায়ক কনটেন্ট তৈরি।
- [ ] গুরুত্বপূর্ণ টুলের standalone how-to guide পরিকল্পনা/তৈরি, প্রাসঙ্গিক internal linkসহ।
- [ ] PR #400/#401-এ আগে করা কনটেন্ট live হয়েছে কি না merge/deploy status অনুযায়ী নিশ্চিত করা।

### অগ্রাধিকার ৩ — Privacy Policy ও consent
- [ ] লাইভ সাইটে GA4 measurement ID `G-GP5S2PDWYS`-এর ব্যবহার যাচাই।
- [ ] সব HTML/JS-এ analytics, external API, third-party library, upload/processing endpoint, cookie/local storage ব্যবহার খুঁজে তালিকা করা।
- [ ] consent banner/CMP বাস্তবে আছে কি না, consent-এর আগে analytics চলে কি না, opt-out/revoke কাজ করে কি না পরীক্ষা।
- [ ] প্রতিটি tool-এর local processing বনাম server/third-party processing সত্যতা যাচাই।
- [ ] প্রমাণ ছাড়া Privacy Policy-তে নতুন disclosure লেখা যাবে না। যাচাই শেষে সঠিক disclosure প্রস্তাব করতে হবে।

### অগ্রাধিকার ৪ — হোমপেজ
- [ ] PR #401-এর homepage About update-এর পাশাপাশি সাতটি সংক্ষিপ্ত guide-এর মান যাচাই।
- [ ] গুরুত্বপূর্ণ টুলের কাজ, input, output, limitations, privacy এবং সংশ্লিষ্ট guide link স্পষ্ট করা।
- [ ] Homepage content duplicate বা keyword stuffing হচ্ছে কি না পরীক্ষা।

### অগ্রাধিকার ৫ — Google Search / Organic
- [ ] sitemap, robots, canonical, redirects এবং live URL status যাচাই।
- [ ] গুরুত্বপূর্ণ পেজের GSC indexing status, impressions, clicks, CTR, query এবং organic traffic trend পর্যবেক্ষণ।
- [ ] “Crawled — currently not indexed” পেজগুলোর unique value/internal link/content quality পর্যালোচনা।
- [ ] Google recrawl/indexing-এর সময় দিতে হবে; তাৎক্ষণিক ফল আশা বা নিশ্চয়তা নয়।

### অগ্রাধিকার ৬ — AdSense
- [ ] AdSense account-এর প্রকৃত rejection/status reason ব্যবহারকারীর dashboard থেকে না পাওয়া পর্যন্ত অনুমান নয়।
- [ ] Low value content feedback-এর জবাবে site-wide content usefulness, originality, tool reliability, privacy disclosure ও navigation যাচাই।
- [ ] কেবল সব প্রমাণ/QA শেষে review readiness recommendation।
- [ ] ব্যবহারকারীর স্পষ্ট অনুমতি ছাড়া AdSense review request জমা নয়।

## 5. স্থায়ী নিরাপত্তা ও অনুমতির নিয়ম

অবশ্যই `PROJECT_RULES.md` পড়তে হবে এবং মানতে হবে।

- মালিকের স্পষ্ট অনুমতি ছাড়া HTML/CSS/JS/assets/config পরিবর্তন, feature/refactor/rollback, commit/merge/deploy নিষিদ্ধ।
- বর্তমানে ব্যবহারকারী এই নির্দিষ্ট কাজের সূচি অনুযায়ী content-only tool/page/guide/homepage improvements চালিয়ে যেতে বলেছেন। এই অনুমতি CSS/JS/logic/protected workflows/config/hosting/DNS/Cloudflare/AdSense settings/Privacy Policy factual claims-এ স্বয়ংক্রিয় অনুমতি নয়।
- Protected workflows: ID Card Print Studio hero/header; Voter ID crop workflow, 85×55 mm, 300 DPI; Digital Ration Card dimensions/crop/inset/PDF quality; Aadhaar/Ayushman workflows; Studio two-column layout।
- Privacy Policy-তে বাস্তব service/consent behavior প্রমাণ ছাড়া পরিবর্তন নয়।
- কোনো PR merge/deploy বা AdSense review submission-এর আগে স্পষ্ট অনুমতি নিতে হবে।
- কোনো পরীক্ষাকে সম্পন্ন বলে দাবি করা যাবে না, যদি তা বাস্তবে চালানো না হয়।

## 6. পুরোনো কাজের তথ্য

- PR #399 merged: currency converter timeout handling (AbortController, 12s)।
- PR #398 merged: homepage guide cards এবং noindex register।
- PR #397 merged: homepage empty-state/inline tool panel cleanup, section reorder, About nav।
- PR #396 merged: titles/descriptions, crosslinks, Portuguese content।
- PR #391 merged: 33 number-to-words/percentage satellite pages noindex, sitemap থেকে বাদ; Text Counter explanations, About, AI prompt disabled।
- ৩৩টি satellite page `noindex,follow`; ৩টি পুরোনো Word shortcut noindex redirect; মোট ৩৬টি excluded URL। এগুলো reindex/remove/redirect পরিবর্তন করতে হলে আলাদা অনুমতি দরকার।
- `404.html` noindex; এটি বন্ধ করা tool নয়।

## 7. নতুন চ্যাটে প্রথমে যা করবে

1. এই handoff file ও `PROJECT_RULES.md` খুলে পড়বে।
2. PR #401/#402-এর বর্তমান status/head/diff/workflow runs যাচাই করবে; কোনো অনুমতি ছাড়া merge/close নয়।
3. APK build ও সব QA run-এর final conclusion/logs যাচাই করবে।
4. OpenSEO audit `706e744a-f1ec-41a9-9dc1-72c119896ce7`-এর status/issues/pages পুনরায় খুলবে।
5. অগ্রাধিকার ১-এর QA শেষ করে, অনুমোদিত content-only scope-এর মধ্যে পরবর্তী পেজ/গাইডের কাজ করবে।
6. প্রতিটি সেশনের শেষে এই handoff file-এ Done / In progress / Pending / Needs owner approval আপডেট করবে, যাতে নেটওয়ার্ক বিচ্ছিন্ন হলেও কাজ হারিয়ে না যায়।

**সর্বশেষ অবস্থা:** PR #401 open, PR #402 open (overlap), PR #400 merged। PR #401-এর Global Footer QA ও Social QR Browser Tests success; APK build তখন in_progress। কোনো pending PR merge বা AdSense review submission হয়নি।


## 8. সংযোগ বিচ্ছিন্ন হওয়ার পর পুনরায় যাচাই — 2026-11-29

এই অংশটি আগের handoff-এর পর নতুন করে GitHub ও OpenSEO থেকে যাচাই করা হয়েছে।

### বর্তমান PR অবস্থা
- PR #401 এখনও OPEN, NOT MERGED; বর্তমান head `42a2d32fd14f25d4d902237c01efc648291e7fa8`; ১৩টি ফাইল, ৩২৩ additions, ৫ deletions; mergeable=true।
- PR #401-এ এই handoff ফাইলটিও যোগ হয়েছে। এই ফাইলের সংযোজন কেবল কাজের হিসাব/হ্যান্ডঅফ।
- PR #402 এখনও OPEN, NOT MERGED; head `05abc816e042d5b0d528af8522a4a6c7801838b1`; ৪টি ফাইল, ৫৭ additions, ০ deletions; mergeable=true।
- PR #401/#402-এর `index.html`, `qr-choice.html`, `savings.html`, `unit-converter.html` পরিবর্তন overlap করে। কোনো PR close বা merge করা হয়নি।
- PR #401-এর সর্বশেষ head-এর Global Footer QA run `46286821784`: success।
- PR #401-এর সর্বশেষ head-এর Social QR Browser Tests run `46286821829`: success।
- PR #401-এর APK build run `46286821776`: success (আগে in_progress ছিল)।
- আগের head-গুলোর APK build run `46286798505`, `46286779967`, `46286649145`-ও success; এগুলো পুরোনো commit, তাই সর্বশেষ head-এর run-টাই authoritative।
- সর্বশেষ head-এ basic tag-pair count check ১২টি HTML পেজে balanced ছিল। এটি browser-based regression বা পূর্ণ HTML validation নয়।
- PR #401 এখনও merge/deploy হয়নি; PR #402-ও merge/deploy হয়নি।

### SEO audit পুনরায় যাচাই
- Audit `706e744a-f1ec-41a9-9dc1-72c119896ce7` completed।
- Pages crawled: 50/50; crawl stop: `crawl-page-limit`।
- Lighthouse: 0/0; তাই Lighthouse/CWV score নেই।
- পূর্বের issue/page findings এই handoff-এর Section 3-এ আছে; নতুন চ্যাটে চাইলে issues/pages endpoint থেকে পুনরায় বিস্তারিত নিতে হবে।
- ৭৭টি discovered URL crawl হয়নি — আগের report অনুযায়ী এই সীমাবদ্ধতা রয়ে গেছে।

### গুরুত্বপূর্ণ অনুমতি-সংক্রান্ত ব্যাখ্যা
- `PROJECT_RULES.md` বলছে স্পষ্ট মালিক-অনুমতি ছাড়া কোনো ফাইল সম্পাদনা বা commit করা যাবে না।
- কাজের সূচি ধরে কাজ চালিয়ে যাওয়ার নির্দেশকে protected code/config বা যেকোনো HTML edit-এর blanket approval ধরা যাবে না। কেবল হ্যান্ডঅফ/কাজের হিসাব সংরক্ষণের অনুরোধে এই handoff file update করা হয়েছে।
- পরবর্তী content changes, PR close/merge, deploy, Privacy Policy factual edit বা AdSense review-এর আগে প্রযোজ্য স্পষ্ট অনুমতি নিতে হবে।


## 9. সর্বশেষ পুনঃসংযোগ যাচাই — 2026-11-29 (পরবর্তী সেশন)

- PR #401 বর্তমান head: `a60b3a70bca129ef1c9a9190e179f53b38e0add9`; OPEN, NOT MERGED; ১৩ files, ৩৫২ additions, ৫ deletions; mergeable=true।
- PR #402: OPEN, NOT MERGED; head `05abc816e042d5b0d528af8522a4a6c7801838b1`; ৪ files, ৫৭ additions; mergeable=true।
- PR #401-এর সর্বশেষ head-এর Global Footer QA `46287334526`: success।
- PR #401-এর সর্বশেষ head-এর Social QR Browser Tests `46287334542`: success।
- PR #401-এর সর্বশেষ head-এর APK Build `46287334523`: তখন in_progress; নতুন চ্যাটে পুনরায় poll করতে হবে।
- PR #401-এর আগের head `17dcc7a...`-এর APK Build `46286821776`: success। আগের head-এর সব QA success।
- PR #401/#402 overlap রয়ে গেছে; কোনো PR close/merge হয়নি।
- এই handoff আপডেট নিজেও PR #401 branch-এ commit করা হয়েছে; কোনো application source file পরিবর্তন করা হয়নি।
- SEO audit `706e744a-f1ec-41a9-9dc1-72c119896ce7`: completed, 50/50 pages; crawl-page-limit; Lighthouse 0/0; 77 discovered URLs আগের রিপোর্ট অনুযায়ী crawl হয়নি।
- পরবর্তী চ্যাটে প্রথমে PR #401 APK run `46287334523`-এর final conclusion দেখবে, তারপর Section 4 checklist-এর বাকি QA ও content/guides task-এ এগোবে।


## 10. মালিকের অনুমতিতে HTML structure ও duplicate content সংশোধন — 2026-11-29

ব্যবহারকারীর স্পষ্ট অনুমতি: PR #401-এর `index.html` ও `unit-converter.html`-এর HTML সমস্যা সংশোধন এবং PR #401/#402-এর overlapping content একত্র/duplicate কমানো। অনুমতির সীমা content-only HTML; CSS, JavaScript, calculator logic, tool workflow, assets, configuration, protected workflow, Privacy Policy, merge, close বা deploy অন্তর্ভুক্ত নয়।

### সম্পন্ন পরিবর্তন (সব PR #401 branch-এ)
- `index.html`: Unit Conversion Basics guide-এর অনুপস্থিত `</article>` যোগ; guides grid-এর শেষে অতিরিক্ত `</article>` সরানো। এতে পরবর্তী guide card-গুলো আলাদা article হিসেবে সঠিক nesting পায়।
  - Commit: `6fa182e751b18cb2f66ced4a4cd17aa831eb2d8e`
- `qr-choice.html`: QR static/dynamic destination ব্যাখ্যার duplicate অনুচ্ছেদ বাদ; “Before you publish” checklist-কে নিজস্ব labelled section-এ রাখা; section nesting ঠিক করা। Static বনাম changeable destination-এর মূল ব্যাখ্যা বিস্তারিত guide-এ রাখা হয়েছে।
  - Commit: `230fa55e25f1eaec6858e7c1d81bc3ef7766211f`
- `unit-converter.html`: দুটি overlapping conversion-example section একত্র করে একটি স্বতন্ত্র guide রাখা; length, area/volume, mass, temperature এবং result-checking উদাহরণ সংরক্ষণ; malformed empty related-tools section বাদ। Calculator markup ও JavaScript অপরিবর্তিত।
  - Commit: `6fba4dd6c1a627e75bd98e48c62270c372bb2b29`
- Savings worked example অপরিবর্তিত রাখা হয়েছে; পুনর্গণনায় 6% effective annual rate, ₹10,000 starting amount, মাস শেষে ₹1,000 contribution, 12 মাসের ফল ₹22,926.53 (প্রায়) — প্রদত্ত উদাহরণের সঙ্গে মেলে।
- PR #402-এর কোনো ফাইল/branch পরিবর্তন করা হয়নি এবং PR close/merge করা হয়নি। PR #402 এখনও duplicate-content PR হিসেবে open; close করার জন্য আলাদা স্পষ্ট অনুমতি প্রয়োজন।

### QA ও বর্তমান PR অবস্থা
- পরিবর্তনের পরে PR #401 head: `6fba4dd6c1a627e75bd98e48c62270c372bb2b29`; PR #401 open, not merged; ১৩ files, 355 additions, 5 deletions; mergeable=true।
- এই head-এ নতুন workflow runs শুরু হয়েছে:
  - APK Build: `46288101323` — in_progress (শেষ যাচাইয়ে)
  - Social QR Browser Tests: `46288101296` — in_progress (শেষ যাচাইয়ে)
  - Global footer QA: `46288101340` — in_progress (শেষ যাচাইয়ে)
- নতুন head-এর final browser/build ফলাফল এখনও নিশ্চিত নয়। শেষ হওয়ার পর পুনরায় status ও logs যাচাই করতে হবে।
- Full HTML/browser QA এখনও সম্পন্ন বলে দাবি করা হচ্ছে না।
- কোনো merge, close, deployment বা AdSense review submission হয়নি।

### পরবর্তী কাজ
1. উপরোক্ত তিনটি workflow run-এর final conclusion ও প্রয়োজন হলে logs পরীক্ষা।
2. PR #401-এর সব ১৩টি HTML ফাইলের browser/HTML structural QA সম্পন্ন করা; বিশেষ করে homepage guide nesting, QR choice section structure, Unit Converter related-tools boundary।
3. PR #402-এর duplicate PR হিসেবে পরবর্তী পদক্ষেপ মালিকের অনুমোদনের অপেক্ষায়।
4. QA শেষে টুল পেজের বাকি checklist ধরে content audit ও original practical guides-এ অগ্রসর হওয়া।


## 11. অতিরিক্ত static structure check ও চূড়ান্ত markup সংশোধন — 2026-11-29

Section 10-এর প্রথম সংশোধনের পর targeted structural check-এ আরও দুটি boundary issue ধরা পড়ে; একই অনুমোদিত content-only scope-এ সেগুলোও ঠিক করা হয়েছে:
- `qr-choice.html`: QR overview section-এর closing tag checklist section-এর আগে যোগ করা হয়েছে।
  - Commit: `18830968fb4f2144e51cdb375595bf44eb9a7bc0`
- `unit-converter.html`: malformed empty `<section aria-labelledby="related-tools-title"</section>` line সরানো হয়েছে; সঠিক related-tools section অক্ষত।
  - Commit: `dc38d8dc2e4c69938ccb173828313d59d2be7b3b`

### Static structure QA
- PR #401-এর ১২টি HTML ফাইলে comment/script/style content বাদ দিয়ে `section`, `article`, `main`, `div` structural tag pairing পরীক্ষা করা হয়েছে।
- ১২/১২ ফাইলে এই নির্বাচিত tag-গুলোর nesting mismatch বা unclosed tag পাওয়া যায়নি।
- এটি targeted structural check; পূর্ণ HTML5 conformance validator বা প্রতিটি পেজের interactive browser regression-এর বিকল্প নয়।
- Savings worked example-এর arithmetic পুনরায় যাচাই: ফল ₹22,926.53 (প্রায়), উদাহরণে বর্ণিত assumptions অনুযায়ী।
- PR #401-এর latest source commit `dc38d8dc2e4c69938ccb173828313d59d2be7b3b`; Open PR, not merged; ১৩ files, 386 additions, 5 deletions; mergeable=true (শেষ যাচাইয়ে)।
- এই source commit-এর workflows: APK Build `46288216858` in_progress; Social QR Browser Tests `46288216866` in_progress; Global footer QA `46288216891` success। Final result নতুন করে যাচাই করতে হবে।
- Handoff update commit এই source commit-এর পরে হতে পারে; source files অপরিবর্তিত থাকলে উপরোক্ত source-level checks একই থাকবে।


## 12. সর্বশেষ QA সম্পন্ন — 2026-11-29

### PR #401 latest verified head
- সর্বশেষ যাচাইকৃত head: `f7dccb099ef77885dbc0a6785f1cf82afdbcaabe`; PR #401 এখনও open, not merged।
- PR #401-এর ১২টি HTML source file-এ targeted structural pairing check: ১২/১২ balanced; কোনো `section`, `article`, `main`, `div` mismatch/unclosed tag পাওয়া যায়নি। এটি পূর্ণ HTML5 validation নয়।
- PR #401-এর তিনটি workflow-ই এই head-এ completed:
  - APK Build run `46288261435`: success। APK build ও package-count verification success; workflow artifact upload success; release publish step skipped (workflow run context-এ release প্রকাশ হয়নি)।
  - Social QR Browser Tests run `46288261473`: success; Chromium desktop/mobile test step success; Playwright report/traces upload success।
  - Global footer QA run `46288261454`: success; shared footer coverage ও privacy entry point validation success।
- APK artifact: `InfoJano-Tool-APKs`, artifact ID `15320379939`, size 987,914 bytes; expiry 2026-12-29T17:15:05Z।
- এই workflow ফলাফলগুলো কেবল উল্লিখিত PR head-এর জন্য। Live production deployment বা AdSense approval বোঝায় না।

### OpenSEO audit read-only recheck
- Project: InfoJano SEO (`infojano.com`); audit `706e744a-f1ec-41a9-9dc1-72c119896ce7` completed।
- ৫০/৫০ page crawl; stop reason `crawl-page-limit`; আরও ৭৭টি discovered URL crawl হয়নি।
- ৫০টি crawled page-এ একমাত্র reported issue: crawl-page-limit warning। Lighthouse 0/0; তাই performance/Core Web Vitals score নেই।
- AI visibility tracker configured নয়; কোনো saved prompt/run নেই। নতুন tracker বা paid answer collection শুরু করা হয়নি।
- Saved SEO reports নেই। কোনো OpenSEO project context পরিবর্তন করা হয়নি।

### এখনকার অবস্থা / সীমা
- PR #401-এর APK build ও দুই QA workflow শেষ এবং success।
- PR #401 এখনও open; merge/deploy হয়নি। PR #402 untouched এবং open; তার close/merge বা পরিবর্তনের জন্য আলাদা অনুমতি দরকার।
- Remaining SEO crawl coverage পেতে robots.txt/config বদলানো, বড় crawl বা নতুন paid AI visibility tracking শুরু করা হয়নি।
- কোনো Privacy Policy factual edit, AdSense review submission, DNS/hosting/config, CSS/JS বা calculator logic পরিবর্তন হয়নি।


## 13. বাকি QA ও duplicate PR নিষ্পত্তি — 2026-11-29

### PR #401 — গভীর content/structure review
- Structural source commit: `c1d6aadbea62d27cb5c3266e4acbcd76dcc8d778`; subsequent handoff-only commits were added to the same branch. Check the live PR for the exact current head before continuing. PR remains open and not merged; latest verified snapshot reports mergeable=true, with main as ancestor and branch ahead of main.
- মোট ১৭টি changed file: ১৬টি HTML + এই handoff Markdown নথি। CSS, JS, calculator logic, workflows, assets, config বা privacy policy পরিবর্তন হয়নি।
- PR-এর ১২টি নির্বাচিত content page-এ এক H1, duplicate ID নেই, aria-labelledby target missing নেই, image alt অনুপস্থিত নেই, empty link নেই, দীর্ঘ exact duplicate paragraph নেই।
- আরও ৪টি sitemap page-এ semantic main landmark অনুপস্থিত ছিল: `countdown-timer-india.html`, `countdown-timer-bangladesh.html`, `countdown-timer-usa.html`, `elapsed-time-calculator-guide.html)। PR #401 branch-এ wrapper class/style না বদলে structural `main` landmark যোগ করা হয়েছে। চার ফাইলেই main/div/section/article pairing recheck-এ balanced।
- PR body ও conversation-এ নতুন QA scope, metadata findings এবং latest head-এর CI pending status আপডেট করা হয়েছে।
- Latest PR head `1a292bbc55e94b3a50818d84b58657ad1dddca3d`-এ workflow-run query-তে কোনো নতুন run পাওয়া যায়নি।
- পূর্বের content head `f7dccb099ef77885dbc0a6785f1cf82afdbcaabe`-এ APK Build, Social QR Browser Tests, Global Footer QA—তিনটিই success ছিল। নতুন semantic landmark commit `c1d6aad...`-এর জন্য নতুন workflow run এখনও পাওয়া যায়নি; নতুন head-এর CI pass হয়েছে বলা যাবে না।

### PR #402 — duplicate হিসেবে বন্ধ
- PR #402-এর চারটি পরিবর্তিত ফাইল (`index.html`, `qr-choice.html`, `savings.html`, `unit-converter.html`) PR #401-এর একই ফাইলগুলোর সঙ্গে তুলনা করা হয়েছে।
- PR #401-এ About, QR choice, savings content আরও সম্পূর্ণ; unit-converter guide-এ PR #402-এর area/volume reference এবং precision checks-সহ পূর্ণতর section রয়েছে।
- PR #402-এ comment দিয়ে PR #401-কে canonical continuation হিসেবে উল্লেখ করে 2026-11-29-এ closed করা হয়েছে। PR #402 merged নয়। PR #401 open রয়েছে।
- PR #402 close URL: https://github.com/barsulkhan/InfoJano/pull/402

### Sitemap ও crawl coverage
- main branch-এর `sitemap.xml`-এ ৭৫টি URL পাওয়া গেছে; `robots.txt`-এ `User-agent: * / Allow: /` এবং sitemap reference আছে।
- প্রধান SEO audit `70184b6f-7782-4bdf-ad47-f9c3ad7c727d`: ৫০/৫০ pages; Free-plan crawl cap ৫০-এ থেমেছে। Issue list-এ crawl-page-limit warning ছাড়া আর কোনো issue নেই।
- পাঁচটি targeted seed audit (প্রতিটি ৫০ পেজ cap) চালানো হয়েছে: social-media image resizer, age-in-days, BMI guide, Ayushman card, India countdown। এগুলো মিলিয়ে ৫৪টি distinct URL crawl হয়েছে—মূল ৫০টির সঙ্গে চারটি seed-specific page যোগ হয়েছে; বাকি sitemap pages crawler cap-এর কারণে পুরোপুরি audit হয়নি।
- পাঁচটি targeted audit-এ crawl-limit warning প্রতিটি run-এ ছিল। অতিরিক্ত findings: `age-in-days-calculator.html` meta description ১৬৯ অক্ষর (audit-এর ১৬০ limit-এর বেশি); `ayushman-card-print.html` title ৬৩ অক্ষর (audit-এর ৬০ limit-এর বেশি)। বর্তমান অনুমোদিত PR scope-এ metadata edit করা হয়নি; এগুলো পরবর্তী metadata pass-এর জন্য নথিভুক্ত।
- sitemap-এর ৫০টি crawl করা URL-এর বাইরে থাকা ২৫টি URL-এর source-level content/metadata/heading scan করা হয়েছে। সেগুলোর মধ্যে উপরের চারটি missing-main landmark fix করা হয়েছে। এটি পূর্ণ ২৫-পৃষ্ঠার crawler/browser QA নয়।
- Lighthouse চালানো হয়নি; তাই এই audit batch থেকে Core Web Vitals/performance score নেই।

### অবশিষ্ট সীমাবদ্ধতা
- PR #401 open; merge/deploy হয়নি। নতুন head-এর workflow QA pending।
- sitemap/robots, privacy policy, analytics/consent configuration, metadata, calculator/JS, assets বা AdSense settings পরিবর্তন করা হয়নি।
- AdSense review request জমা হয়নি।


## 14. বাকি sitemap source review ও metadata cleanup — 2026-11-29

### ২১টি অতিরিক্ত sitemap URL
- আগের ৫৪টি distinct crawled URL-এর বাইরে থাকা ২১টি sitemap URL-এর PR branch source scan করা হয়েছে।
- সব ২১টিতে একটি করে H1, duplicate ID নেই, `aria-labelledby` reference missing নেই, image alt অনুপস্থিত নেই, এবং `main/div/section/article` tag pairing balanced।
- ২১টি পেজের title ও meta description length recheck: title সর্বোচ্চ ৬০ অক্ষর, description সর্বোচ্চ ১৬০ অক্ষর।
- এই ২১টি পেজে source-level scan হয়েছে; এটি live browser rendering বা independent crawler audit নয়।

### Metadata corrections (PR #401 branch)
- আগের OpenSEO warnings: `age-in-days-calculator.html` meta description ১৬৯ থেকে ১৩৫ অক্ষর; `ayushman-card-print.html` title ৬৩ থেকে ৫১ অক্ষর।
- অতিরিক্ত source-level length findings সংশোধন: `birthday-countdown-calculator.html`, `what-happened-on-my-birthday.html`, `business-days-calculator.html`, `date-duration-calculator.html`, `bmi-weight-categories.html`, `bmi-healthy-weight-range.html`, `bmr-calculator.html`, `aadhaar-card-print.html`, `digital-ration-card-print.html`, `work-hours-calculator.html`, `elapsed-time-calculator-guide.html`।
- যেখানে একই metadata social/structured fields-এ পুনরাবৃত্ত ছিল, সেগুলোও একই নতুন title/description-এ align করা হয়েছে। Canonical URL, page body, CSS, JS বা tool logic পরিবর্তন করা হয়নি।
- মোট ১৩টি sitemap page-এর metadata সংক্ষিপ্ত/সামঞ্জস্য করা হয়েছে।

### OpenSEO crawl limitation
- নতুন targeted audit শুরু এবং পুরোনো audit-এর নির্দিষ্ট auditId দিয়ে page details পড়ার চেষ্টা করলে OpenSEO connector `NOT_FOUND` ফেরত দিয়েছে। Project এবং সর্বশেষ audit summary এখনও list/status endpoint-এ দৃশ্যমান।
- তাই ২১টি পেজের জন্য নতুন পৃথক crawler audit নিশ্চিত করা যায়নি। এই সীমাবদ্ধতা PR body-তেও স্পষ্টভাবে লেখা হয়েছে; source scan-কে crawler audit বলা হয়নি।

### Latest PR #401 CI snapshot
- Latest head: `838d45685336ae2f134c49997f04acf04ef404db`; PR open, not merged; mergeable=true; 29 changed files (+504/-48)।
- Global footer QA run `46289543907`: success।
- Social QR Browser Tests run `46289543905`: in progress; Chromium installation active; browser tests pending।
- APK build run `46289543918`: in progress; icon/manifest/APK matrix validation passed; APK build active; package count, artifact upload and release steps pending।
- Merge, production deploy বা AdSense submission হয়নি।


### Preview deployment note
- PR bot comment-এ Cloudflare Worker preview deployment success দেখা গেছে, commit `6820b1c`-এর জন্য (`infojano-shortlink-api` preview worker)।
- এটি automated PR preview only; production Worker বা website deploy/merge নয়। বর্তমান content PR-এর HTML page changes production-এ প্রকাশিত হয়নি।


### CI completion update — 2026-11-29
- Social QR Browser Tests run `46289543905`: success (Chromium desktop/mobile).
- Global footer QA run `46289543907`: success.
- APK build run `46289543918`: success; APK package-count verification and artifact upload passed. Release publishing was skipped (no release published).
- Artifact `InfoJano-Tool-APKs`, ID `15321557762`, size 987,951 bytes, expires 2026-12-29T17:30:24Z. Artifact belongs to code head `838d45685336ae2f134c49997f04acf04ef404db`; later commits only update handoff documentation and PR description.
- No production release, merge, website deploy or AdSense submission.


## 2026-12-10 — All-tools functional QA expansion (in progress)

- User explicitly authorized changes to HTML, CSS, JavaScript and calculator logic as needed to fix tools, while preserving Homepage Header/Hero/Navigation and protected Print/Crop workflows. This current approval supersedes the older content-only restriction for this work.
- Created isolated branch: `qa/all-tools-functional-coverage-2026-12-10` from `main`. No live deployment or merge.
- Added Playwright regression coverage for GST Calculator, Savings Calculator, Image Compressor, Document Studio, QR Scanner, Social QR Maker, PDF Page Extractor initial state, and Barcode Scanner landing-page routing/limitations. Existing QR Maker, UPI entry, Image Resizer, Percentage and Discount tests remain.
- Expanded `.github/workflows/tool-regression-browser-tests.yml` path filter from five named HTML pages to `**.html`, so changes to any HTML page trigger this browser suite.
- Updated `qa/tool-regression/README.md` to describe the expanded scope.
- Pending: run GitHub Actions, inspect failures and job logs, correct flaky/incorrect tests, then extend QA to remaining tools in batches. Only confirmed product defects will be fixed.
- Important coverage boundary: the added PDF Extractor test is an initial-state smoke test, not a complete PDF extraction/download test; QR Scanner test covers image preview and pre-decode controls, not camera decode; Barcode Scanner page is a landing-page route/limitations test, not a full barcode decoder test; Document Studio tests do not validate PDF/JPG/PNG export yet.
- Protected homepage header/hero/navigation and print/crop workflows have not been edited.


### Follow-up finding — Document Studio runtime defect
- First expanded browser run: 56 passed, 4 failed. All four failures were the two Document Studio interaction tests on desktop and mobile.
- Root cause confirmed by source inspection: the inline JavaScript embedded the literal `</script>` in the string used to generate an editable HTML export. The HTML parser treated it as the end of the live script block, so the rest of the Document Studio initialization code was not parsed/executed. This disabled page creation, zoom and later controls.
- Fixed the embedded closing tag as `<\/script>` in the source string so the browser parses the whole application script while the downloaded HTML still contains a normal `</script>` tag.
- Added an end-to-end download assertion for the editable HTML export.
- Pending rerun of the full desktop/mobile regression suite. This is a confirmed runtime defect fix, not a test-only workaround.

- Added an all-page route smoke test covering all 118 tracked HTML pages at this snapshot. It checks successful HTTP responses and non-empty document titles in both configured Chromium projects. This is route coverage only; feature-level tests remain necessary for individual tools.

- Expanded feature-level browser tests with Unit Converter, Tip Calculator, Text Counter, Time Calculator (overnight shift), Number to Words, Date Difference and Work Hours Calculator. These supplement the all-118-route smoke test.

- Added a CI static gate that extracts inline JavaScript from every root HTML page and runs Node syntax validation before browser tests. This should catch malformed inline script blocks like the Document Studio issue before runtime tests.

- The new all-page JavaScript syntax gate exposed a second issue in the same Document Studio export string: a literal line break inside a single-quoted JavaScript string. Escaped the line break as `\\n` so the script parses and the downloaded HTML still contains the intended line break. The syntax gate caught this before the browser suite.

- Adjusted the static syntax scanner to recurse through nested HTML files as well as root pages, so the archived HTML file under `backups/` is included too. The route smoke test already includes every tracked HTML path.

- Added EMI Calculator regression coverage for a zero-interest monthly loan and invalid loan amount handling.

- Added Loan Interest Calculator regression coverage for simple-interest arithmetic and negative-principal validation.

- Optimized the 118-route smoke test to use Playwright HTTP requests rather than navigating every page in a browser. It still checks each response and HTML title, while avoiding external script/resource loading and excessive runtime.

- Added conversion-tool regression tests: Image to PDF verifies a valid downloadable PDF is produced; PDF to JPG verifies conversion and ZIP controls stay disabled before a PDF is selected.

- The first full route-smoke run revealed that `google4a4795e5c7c03eae.html` is a Search Console verification file, not a website page, and correctly has no title. Excluded that verification file from the 117-page website route check.
- The same run showed the Unit Converter's numeric input correctly rejects non-numeric text at the browser control level; updated the validation test to use an empty numeric field instead of attempting an impossible text entry.

- A follow-up test run caught an invalidly escaped regular-expression literal in the HTTP route smoke test's HTML-title parser (test-code syntax only; product files were unaffected). Corrected the expression and committed the fix; rerun is pending.

- Latest browser run: 84 passed, 2 failed, both from the EMI zero-interest regression. The displayed EMI stayed at the default calculation (₹20,758) and the tenure label stayed at 60 months. Added explicit assertions for the amount, rate, tenure and unit controls before calculation to determine whether inputs are changing or the calculation event is not responding. No EMI product code changed pending this diagnosis.

- EMI source inspection found a one-time Service Worker `controllerchange` handler that reloads the page. The regression browser context now blocks Service Workers so first-visit PWA control/reload behavior cannot race with form-entry assertions. This changes test configuration only; it does not alter the production Service Worker.

### Validation success — 2026-12-10
- Latest full Tool Regression run on commit `c09695a43025b7e3e6db33ec2d4927fbf43d4924`: **86 passed** in Chromium desktop and mobile (1.6 minutes).
- Inline JavaScript syntax validation passed before browser tests.
- All 117 website HTML route checks passed on both projects.
- Document Studio Add Page, zoom and editable HTML export tests passed after the script-string fix.
- EMI zero-interest calculation and invalid amount tests passed after blocking Service Workers in the test browser context; production Service Worker code was not changed.
- This confirms the QA/test batch only. It does not mean every tool has full end-to-end coverage; PDF extraction, QR camera decoding, barcode decoding and full document PDF/JPG/PNG export still need dedicated tests.

- Added deeper end-to-end checks for QR Scanner image decoding (using a PNG generated by the QR Maker) and PDF Page Extractor (create a two-page PDF, extract page 2, verify the output contains one page).

## 2026-12-15 — PDF Signature Validator QA ও পরবর্তী পরীক্ষার পরিকল্প (PR #428)

**Repository:** https://github.com/barsulkhan/InfoJano  
**PR:** https://github.com/barsulkhan/InfoJano/pull/428  
**Branch:** `feature/pdf-validator-simple-verify-flow`  
**সর্বশেষ জানা commit (নথি আপডেটের আগে):** `1d6218f46797594989e6976f751e883b25ed34fe`  
**অবস্থা:** PR OPEN, NOT MERGED; production deployment হয়নি।

### ইতিমধ্যে করা কাজ — প্রমাণিত অবস্থা
- PDF Signature Validator-এর frontend/backend scaffold, API tests এবং trust-readiness documentation PR #428-এ আছে।
- `qa/tool-regression/tests/pdf-signature-validator.spec.js`-এ browser regression tests যোগ হয়েছে: disconnected mode-এ PDF upload না হওয়া, empty/20 MB-এর বেশি PDF reject হওয়া, mobile/desktop layout overflow check।
- Commit `dd2e0c2df5f8bd837a95576ed740edc9cae30250`-এ browser tests চালিয়ে সফল ফল পাওয়া হয়েছিল; ওই commit-এর Global Footer QA, PDF Signature Validator API Tests, Tool Regression Browser Tests এবং APK Build workflows সফল হয়েছিল। এগুলো আগের commit-এর ফল; সর্বশেষ commit-এর ফল হিসেবে গণ্য করা যাবে না।
- Lighthouse Mobile ও Desktop audit চালানোর জন্য GitHub Actions workflow যোগ করা হয়েছে। প্রথম workflow-এ shell continuation সমস্যা ঠিক করে commit `1d6218f46797594989e6976f751e883b25ed34fe` করা হয়েছে।
- সর্বশেষ দেখা Actions snapshot-এ Global Footer QA সফল ছিল; Tool Regression Browser Tests, PDF Signature Validator API Tests এবং APK Build তখনও চলমান ছিল। Lighthouse steps তখন pending ছিল। নতুন চ্যাটে সর্বশেষ run-এর final conclusion পুনরায় যাচাই করতে হবে।
- Validator এখনো production API-তে connected নয়; API base URL ফাঁকা। CCA trust roots fingerprint-verified/configured নয়; CRL/OCSP revocation status এখনো authoritative ভাবে যাচাই করা হয় না। তাই কোনো PDF-কে এখনই fully trusted/valid বলে ঘোষণা করা যাবে না।
- PR #428 merge বা production deploy করা হয়নি।

### এই Lighthouse পরীক্ষার পর বাকি QA — বাধ্যতামূলক ক্রম
1. Lighthouse Mobile ও Desktop: Performance, Accessibility, Best Practices, SEO score/report সংগ্রহ এবং ফল পর্যালোচনা।
2. Real PDF testing: আসল digitally signed PDF, unsigned PDF, corrupted PDF, একাধিক signature ও incremental revision।
3. Signature security: document modification, invalid/broken signature, signature coverage ও tampering cases।
4. Certificate trust: verified CCA India root certificates, chain building, expiry, untrusted/unknown issuer cases। Fingerprint out-of-band যাচাই ছাড়া কোনো root install নয়।
5. Revocation: CRL/OCSP Good, Revoked, Unknown, unavailable/expired evidence; fail-closed আচরণ যাচাই।
6. Password-protected PDF: সঠিক/ভুল password এবং encrypted PDF error handling।
7. Upload security: empty file, wrong MIME/type, malformed PDF, 20 MB boundary/over-limit, parser robustness।
8. Privacy/security: PDF ও password retention, temporary/spooled file cleanup, logs-এ sensitive data না থাকা, HTTPS ও secure storage configuration।
9. API load/resilience: concurrent requests, timeout, memory/disk limits, rate limiting এবং service failure handling।
10. Cross-browser/device: Android Chrome এবং desktop Chrome/Firefox/Edge-এ বাস্তব UI/flow যাচাই।
11. Final regression: validator ও shared/global features-এর regression test।
12. Production readiness: API hosting, HTTPS, CORS, rate limit, health check, monitoring এবং end-to-end live smoke test—deployment environment স্থির হওয়ার পর।

### কাজ চালানোর নিয়ম ও অনুমতি
- একটি ধাপের failure আগে ঠিক করে সংশ্লিষ্ট test পুনরায় চালাতে হবে; failure থাকলে সেটিকে pass বলা যাবে না।
- Synthetic/mock tests-কে real signed-PDF বা production trust validation হিসেবে উপস্থাপন করা যাবে না।
- Lighthouse workflow শেষ না হওয়া পর্যন্ত score বানিয়ে লেখা যাবে না।
- প্রতিটি Actions run-এর commit SHA, run ID, job result এবং artifact/report link এই নথিতে আপডেট করতে হবে।
- PR #428-এর QA ও Lighthouse সবুজ হলেও ব্যবহারকারীর স্পষ্ট অনুমতি ছাড়া PR merge বা production deployment করা যাবে না।
- Homepage Header/Hero/Navigation, homepage index, calculator logic, protected print/crop workflow, shared CSS/JS বা unrelated configuration-এ অনুমতি ছাড়া পরিবর্তন নয়।
- পরবর্তী চ্যাটে প্রথম কাজ: PR #428-এর latest head, PR status, সব Actions run ও Lighthouse artifact/report পুনরায় যাচাই; তারপর উপরের তালিকার প্রথম অসমাপ্ত পরীক্ষাটি শুরু করা।

**পরবর্তী চ্যাটের নির্দেশ:** PDF Signature Validator-এর PR #428-এর কাজ এখান থেকে চালিয়ে যাও। প্রথমে এই handoff section এবং `PROJECT_RULES.md` পড়ো; তারপর latest CI/Lighthouse ফল যাচাই করে বাকি পরীক্ষাগুলো ক্রমানুসারে করো। কোনো Merge/Deploy নয়—আগে স্পষ্ট অনুমতি নিতে হবে।

