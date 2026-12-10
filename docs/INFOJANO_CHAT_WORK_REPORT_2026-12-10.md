# InfoJano — কাজের পূর্ণ হ্যান্ডঅফ ও অগ্রগতি রিপোর্ট

- **রিপোর্টের তারিখ:** ১০ ডিসেম্বর ২০২৬
- **প্রকল্প:** InfoJano
- **Repository:** https://github.com/barsulkhan/InfoJano
- **Live site:** https://infojano.com
- **কাজের Branch:** `qa/all-tools-functional-coverage-2026-12-10`
- **Draft Pull Request:** https://github.com/barsulkhan/InfoJano/pull/423
- **PR শিরোনাম:** Expand functional browser QA across InfoJano tools
- **বর্তমান অবস্থা:** Draft / Open / Unmerged

---

## ১. কেন এই কাজ শুরু করা হয়েছিল

ব্যবহারকারীর নির্দেশ ছিল InfoJano-র সব টুলের কাজ শুরু করা, বন্ধ না করা এবং প্রয়োজন অনুযায়ী টুলগুলোর কার্যকারিতা পরীক্ষা ও সমস্যা ঠিক করা। লক্ষ্য ছিল:

1. টুলগুলো বাস্তবে কাজ করছে কি না যাচাই করা।
2. Calculator-এর হিসাব ও validation পরীক্ষা করা।
3. PDF, Image, QR এবং Document utility-গুলোর ব্যবহারযোগ্যতা পরীক্ষা করা।
4. Desktop ও Mobile browser-এ regression test চালানো।
5. ভবিষ্যতে নতুন পরিবর্তনে পুরনো টুল নষ্ট হচ্ছে কি না ধরার জন্য QA coverage বাড়ানো।
6. পাওয়া bug, test result এবং বাকি কাজ লিখিতভাবে সংরক্ষণ করা।

## ২. কাজের অনুমতি ও সুরক্ষিত অংশ

ব্যবহারকারী HTML, CSS, JavaScript এবং Calculator Logic পরিবর্তনের অনুমতি দিয়েছেন, যদি তা টুল ঠিক করার জন্য প্রয়োজন হয়।

তবে এই কাজের সময় নিচের অংশগুলো সুরক্ষিত রাখা হয়েছে:

- Homepage Header
- Homepage Hero / Banner
- Shared Navigation
- Protected ID Card / Print / Crop workflow

**গুরুত্বপূর্ণ:** এই কাজের PR merge করা হয়নি এবং live site-এ deploy করা হয়নি। Merge ও production deployment-এর জন্য আলাদা অনুমতি প্রয়োজন। AdSense review পুনরায় submit করা হয়নি।

## ৩. এই চ্যাটে কী কী করা হয়েছে

### A. Repository ও QA workflow পর্যালোচনা

- InfoJano GitHub repository-র HTML pages, tool scripts এবং QA workflow দেখা হয়েছে।
- আগে থেকে থাকা Playwright regression suite পরীক্ষা করা হয়েছে।
- আগে suite-এ মূলত পাঁচটি tool-এর test ছিল; তাই coverage বাড়ানোর কাজ করা হয়েছে।
- সব HTML page-এর inline JavaScript syntax যাচাই করার জন্য static QA gate যোগ করা হয়েছে।
- Website route smoke test যোগ করা হয়েছে, যাতে সব published HTML route-এর response এবং title পরীক্ষা হয়।
- Playwright test environment-এ Service Worker block করা হয়েছে, যাতে first-visit controller reload-এর কারণে test input হারিয়ে না যায়। এটি শুধু test configuration; production Service Worker code বদলানো হয়নি।

### B. নিশ্চিত bug fix

**Document Studio — HTML export script parsing bug**

পরীক্ষায় পাওয়া যায়, editable HTML export string-এর মধ্যে:
- script closing tag ঠিকভাবে escape করা ছিল না;
- single-quoted JavaScript string-এর মধ্যে literal newline ছিল।

এর ফলে live inline script invalid হয়ে Document Studio-র Add Page, Zoom এবং পরবর্তী controls কাজ করছিল না।

যা করা হয়েছে:
- script-closing sequence escape করা হয়েছে;
- string-এর newline `\\n` হিসেবে escape করা হয়েছে;
- generated HTML-এর output-এ স্বাভাবিক script closing tag এবং line break বজায় রাখা হয়েছে;
- Add Page, Zoom এবং editable HTML export-এর browser regression test যোগ করা হয়েছে।

### C. Browser test coverage বাড়ানো

নিচের টুলগুলোর জন্য test যোগ/বাড়ানো হয়েছে:

- GST Calculator
- Savings Calculator
- Image Compressor
- Document Studio
- QR Scanner
- Social QR Maker
- PDF Page Extractor
- Barcode Scanner-এর initial page state
- Unit Converter
- Tip Calculator
- Text Counter
- Time Calculator (overnight shift)
- Number to Words
- Date Difference Calculator
- Work Hours Calculator
- EMI Calculator
- Loan Interest Calculator
- Image to PDF
- PDF to JPG

আরও নির্দিষ্টভাবে:
- Image to PDF: image upload করে PDF download এবং PDF header যাচাই।
- PDF to JPG: PDF load না করা পর্যন্ত Convert ও ZIP controls disabled আছে কি না যাচাই।
- QR Scanner: InfoJano QR Maker দিয়ে তৈরি QR image upload করে decoded result যাচাই।
- PDF Page Extractor: page selection এবং one-page PDF output যাচাই।
- EMI: zero-interest instalment এবং invalid loan amount validation।
- Loan Interest: simple-interest calculation এবং negative principal validation।
- Unit Converter: input validation।
- Document Studio: Add Page, Zoom, editable HTML download।

**সীমাবদ্ধতা:** সব tool-এর প্রতিটি feature এখনো test করা হয়নি। তালিকাটি এই চ্যাটে বাস্তবে যোগ করা test scope; এটি সব টুলের পূর্ণাঙ্গ certification নয়।

### D. সব HTML page-এর route ও script পরীক্ষা

সর্বশেষ সফল CI run-এ:

- ১১৮টি HTML file-এ ১৩২টি inline JavaScript block syntax check হয়েছে।
- সব ১৩২টি block syntax validation পাস করেছে।
- ১১৭টি website HTML route-এর response এবং non-empty page title যাচাই হয়েছে।
- আলাদা Google Search Console verification HTML file-টি website route test থেকে বাদ রাখা হয়েছে, কারণ সেটি website content page নয় এবং সেখানে page title থাকা প্রয়োজন নেই।

## ৪. পরীক্ষার ফলাফল — সর্বশেষ যাচাইকৃত অবস্থা

**সর্বশেষ browser regression run:**

- ৯০টি test পাস।
- Chromium Desktop এবং Chromium Mobile—দুই project-এই test চালানো হয়েছে।
- সময়: প্রায় ১.৭ মিনিট।
- ১৩২টি inline JavaScript block syntax validation পাস।
- ১১৭টি website route smoke test দুই browser project-এ পাস।

প্রাসঙ্গিক GitHub Actions run:
- Browser Regression: https://github.com/barsulkhan/InfoJano/actions/runs/48565697862
- Global Footer QA: https://github.com/barsulkhan/InfoJano/actions/runs/48565698499

### APK Build

সর্বশেষ PR head-এর APK build workflow-ও সফল হয়েছে:

- Icon, manifest এবং APK matrix validation পাস।
- ২৩টি tool APK build হয়েছে।
- APK package count যাচাই পাস।
- APK files workflow artifact হিসেবে upload হয়েছে।
- Pull Request event হওয়ায় public GitHub Release publish step skipped হয়েছে।
- কোনো APK হাতে Android device-এ install করে manual test করা হয়নি।

APK build workflow:
https://github.com/barsulkhan/InfoJano/actions/runs/48565697878

## ৫. GitHub-এ কী সংরক্ষিত হয়েছে

- Branch: `qa/all-tools-functional-coverage-2026-12-10`
- Draft PR: https://github.com/barsulkhan/InfoJano/pull/423
- PR-এ QA test, syntax checker, test configuration, Document Studio fix এবং handoff documentation অন্তর্ভুক্ত।
- PR-এর সর্বশেষ যাচাইকৃত head SHA: `7de3ca5db6643e4409d84319673191f7f029cfc1`
- PR এখনো Open এবং Draft; merge হয়নি।
- এই রিপোর্টটিও একই PR branch-এ রাখা হচ্ছে।

## ৬. এখনও যে কাজগুলো বাকি

নিচের কাজগুলোকে সম্পন্ন বলা যাবে না, যতক্ষণ না বাস্তবে পরীক্ষা করে ফল পাওয়া যায়।

### উচ্চ অগ্রাধিকার — Functional QA

1. **Barcode Scanner:** sample barcode image দিয়ে end-to-end decoding test; camera decoding-এর জন্য mocked camera/media stream বা উপযুক্ত browser test।
2. **Document Studio:** PDF, JPG এবং PNG export-এর পূর্ণাঙ্গ end-to-end output test; প্রতিটি output ফাইলের validity যাচাই।
3. **PDF Page Extractor:** আরও page range, invalid range, multiple-page selection, encrypted/corrupt PDF এবং download error cases পরীক্ষা।
4. **Image Compressor:** supported/unsupported file type, large image, corrupt image, target-size failure/success, output dimensions এবং download যাচাই।
5. **QR Scanner:** malformed image, no-code image, camera permission denied, camera unavailable এবং camera stop/restart cases।
6. **Social QR Maker:** URL validation, platform-specific profile URL, multi-link/hub generation এবং generated QR scan test।
7. **GST ও Savings:** আরও boundary values, decimal rounding, zero/maximum values এবং expected financial formula যাচাই।

### মাঝারি অগ্রাধিকার — বাকি টুলগুলোর coverage

8. সব বাকি calculator ও utility page-এর জন্য feature-specific regression test যোগ করা।
9. Date/time, currency, unit conversion এবং financial calculators-এর boundary/rounding test বাড়ানো।
10. Tool error messages, empty input, invalid input এবং mobile viewport behaviour যাচাই।
11. External CDN বা library unavailable হলে tool কীভাবে আচরণ করে তা পরীক্ষা।

### Device ও release validation

12. ২৩টি APK artifact download করে Android device-এ install ও launch test করা।
13. প্রতিটি APK সঠিক tool page খুলছে, icon/manifest ঠিক আছে এবং network ছাড়া/ধীর network-এ কী আচরণ করে তা যাচাই।
14. APK build success-কে manual device QA হিসেবে গণ্য করা যাবে না।
15. Draft PR review করে সব required checks নিশ্চিত করা।
16. ব্যবহারকারীর আলাদা অনুমতি ছাড়া PR merge বা live deployment করা যাবে না।

## ৭. এই মুহূর্তে কী করা হয়নি

- PR #423 merge করা হয়নি।
- Live website deploy করা হয়নি।
- Homepage Header, Hero বা Navigation পরিবর্তন করা হয়নি।
- Protected Print/Crop workflow পরিবর্তন করা হয়নি।
- AdSense review পুনরায় submit করা হয়নি।
- সব InfoJano tool-কে সম্পূর্ণ tested বা bug-free ঘোষণা করা হয়নি।
- APK হাতে Android device-এ install করে যাচাই করা হয়নি।

## ৮. পরবর্তী কাজের ধারাবাহিকতা

পরের সেশনে এই ক্রমে কাজ চালাতে হবে:

1. PR #423-এর সর্বশেষ CI status ও branch head যাচাই।
2. Barcode Scanner-এর sample-image decode test যোগ ও চালানো।
3. Document Studio-র PDF/JPG/PNG export end-to-end test।
4. Image Compressor এবং PDF Page Extractor-এর edge-case coverage বাড়ানো।
5. QR Scanner camera failure এবং Social QR validation test।
6. বাকি tool pages-এ পর্যায়ক্রমে regression coverage যোগ করা।
7. প্রতিটি confirmed product bug fix করে test পুনরায় চালানো।
8. প্রতিটি পরিবর্তন এই handoff/report-এ তারিখসহ লিখে রাখা।
9. সবশেষে Draft PR-এ QA evidence সংরক্ষণ; merge/deploy কেবল আলাদা অনুমতির পরে।

---

**রিপোর্টের শেষ কথা:** এই চ্যাটে কাজের সবচেয়ে বড় অর্জন হলো Document Studio-র একটি নিশ্চিত script-breaking bug ঠিক করা, browser QA-কে ৯০টি passing test পর্যন্ত বাড়ানো, ১১৮টি HTML file-এর ১৩২টি inline script syntax-check করা এবং ২৩টি tool APK build ও artifact upload সফল করা। তবে Barcode camera decoding, Document Studio-র সব export format এবং আরও অনেক tool-এর গভীর functional QA এখনো বাকি। তাই কাজ চলমান।

## ৯. পরবর্তী QA অগ্রগতি (১০ ডিসেম্বর ২০২৬, একই কাজের ধারাবাহিকতা)

আগের রিপোর্টের পরে আরও test যোগ করা হয়েছে:

- Document Studio PNG ও JPEG export: browser-generated canvas output download হয় কি না এবং ফাইলের PNG/JPEG signature সঠিক কি না যাচাই। html2canvas dependency test-এ stub করা; তাই এটি export/download plumbing পরীক্ষা, বাস্তব layout rasterization-এর পূর্ণ visual QA নয়।
- Document Studio PDF action: browser print flow ডাকা হচ্ছে কি না এবং PDF-saving নির্দেশনা/print page style সেট হচ্ছে কি না যাচাই। এটি browser-এর Save as PDF output file-এর পূর্ণ পরীক্ষা নয়।
- Barcode decoding fallback integration: QR Scanner-এর ZXing multi-format fallback থেকে পাওয়া decoded value UI-তে দেখায় কি না যাচাই। Decoder-টি test-এ stub করা; তাই এটি বাস্তব barcode image recognition-এর প্রমাণ নয়।
- নতুন test suite-এর CI run চলছে: https://github.com/barsulkhan/InfoJano/actions/runs/48567069363
- একই commit-এ Global Footer QA পাস করেছে; APK build এবং browser regression result এখনও pending।

**সীমাবদ্ধতা স্পষ্টীকরণ:** Barcode Scanner আলাদা decoder page নয়; `barcode-scanner-online.html` হলো guidance/landing page এবং scanner UI `qr-scanner.html`-এ। বাস্তব Code 128/EAN/UPC barcode image দিয়ে decoder-টির আসল recognition এখনো আলাদাভাবে যাচাই করা বাকি।

## ১০. QR Scanner failure-state QA (১০ ডিসেম্বর ২০২৬)

সর্বশেষ branch commit `e60c0554e2e47667e7ad8c5e5e93b33fd8238f91`-এ আরও দুটি test যোগ হয়েছে:

- QR image-এ কোনো code না থাকলে scanner যেন স্পষ্ট “Could not read this image” বার্তা দেখায়।
- Camera permission denied হলে scanner error message দেখায় এবং Start/Stop controls স্বাভাবিক অবস্থায় ফিরে আসে।
- Camera permission test-এ ZXing video decoder-এর permission rejection স্পষ্টভাবে simulate করা হয়েছে।

এই সর্বশেষ commit-এর browser CI run: https://github.com/barsulkhan/InfoJano/actions/runs/48567365601
সর্বশেষ দেখা অবস্থায় inline script syntax check পাস করেছে; Chromium installation চলছিল, browser tests তখনো শুরু হয়নি। তাই এই নতুন test-গুলোর pass/fail এখনো নিশ্চিত নয়।

## ১১. CI failure analysis and test-harness corrections (১০ ডিসেম্বর ২০২৬)

সর্বশেষ completed browser run `48567365601`-এ **96 passed, 4 failed** (Chromium desktop/mobile-এ একই দুটি test failure)।

Failure-এর কারণ:
- Document Studio PDF print test CSS text-কে style element-এর text হিসেবে খুঁজছিল; browser CSSOM-এ @page rule যাচাই করাই সঠিক।
- Barcode fallback test `addInitScript` দিয়ে ZXing stub দিয়েছিল, কিন্তু page-এর পরে লোড হওয়া ZXing CDN script সেই stub overwrite করছিল।

দুটি test-harness issue ঠিক করা হয়েছে:
- PDF print test এখন CSSOM stylesheet rules থেকে A4 portrait @page rule যাচাই করে।
- Barcode fallback test এখন ZXing CDN script-টি Playwright route দিয়ে test stub-এ বদলায়, ফলে test সত্যিকারের UI fallback path চালায়।

এই test corrections কোনো live tool runtime code বদলায়নি। নতুন CI ফলাফল অপেক্ষমাণ।
