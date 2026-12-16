# InfoJano PDF Signature Validator — ধাপে ধাপে কাজের তালিকা

শেষ আপডেট: 2026-12-16
প্রজেক্ট: https://infojano.com/pdf-signature-validator.html
API: https://infojano-pdf-validator.onrender.com
Repository: https://github.com/barsulkhan/InfoJano

## উদ্দেশ্য
PDF signature integrity, cryptographic signature, signer certificate chain, validity এবং revocation evidence যাচাই করা। প্রমাণ ছাড়া কখনো Valid দেখানো যাবে না।

## বর্তমান ভিত্তি
- PR #433 merged: signed-content integrity ও CMS signature validity আলাদা করা হয়েছে।
- PR #434 merged: India PKI source research, trust-material audit utility এবং synthetic audit tests যোগ হয়েছে। Merge commit: 92a1b766723e9534d5bb98d47a106fd4203f2808
- Trust bundle এখনো configure করা নেই; revocation status এখনো নিশ্চিত GOOD হিসেবে প্রকাশিত হয় না।
- final_valid_verdict_enabled=false রাখতে হবে যতক্ষণ না সব release gate প্রমাণসহ পাস করে।

## কাজের তালিকা — একটির পর একটি

### ধাপ 1 — CCA Root Certificate ও Fingerprint
স্ট্যাটাস: 🟡 আংশিক সম্পন্ন — উভয় Root binary, CCA-র fingerprint confirmation (ব্যবহারকারীর নিশ্চিতকরণ অনুযায়ী) এবং উভয় Root CRL-এর signature যাচাই সফল; signer-specific CA chain এখনো pending।

**যা নিশ্চিত হয়েছে (2026-12-16):**
1. CCA Root পেজে CCA India 2022 (02.02.2022–02.02.2042) এবং CCA India 2022 SPL (20.09.2022–20.09.2042) সক্রিয় Root হিসেবে তালিকাভুক্ত।
2. CCA বলেছে Root Certificate download করার পর genuineness যাচাইয়ের জন্য verifyroot@cca.gov.in-এ ইমেল করলে thumbprint ফেরত আসে; একই ইমেল থেকে latest CRL-ও চাওয়া যায়।
3. CCA Root পেজের Certificate/CRL ফাইল টেবিলে আছে, কিন্তু browser text extraction-এ প্রকৃত binary download href প্রকাশিত হয়নি।
4. CCA FAQ বলছে signer certificate এবং সম্পূর্ণ issuer chain Root পর্যন্ত দরকার।
5. CCA 2022 SPL directory-তে e-Mudhra CA SPL 2022 ও IDRBT CA SPL 2022 তালিকাভুক্ত। nCode CA 2022-এর official parent হলো CCA India 2022 (standard root), SPL নয়। তাই nCode chain-এর জন্য 2022 SPL Root অন্ধভাবে যোগ করা যাবে না।
6. CCA CA directory থেকে nCode Solutions CA 2022-এর official direct URL পাওয়া গেছে: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer
7. ব্যবহারকারী CCA-এর ইমেলে পাঠানো দুই Root-এর SHA-256 fingerprint আমাদের গণনা করা fingerprint-এর সঙ্গে হুবহু মিলে গেছে বলে নিশ্চিত করেছেন। ইমেলের মূল স্ক্রিনশট/বডি এই রেকর্ডে সংরক্ষিত নয়; confirmation source হলো ব্যবহারকারীর প্রত্যক্ষ নিশ্চিতকরণ।
8. আপলোড করা CCA India 2022 Root certificate-এর SHA-256: `9a3fd3176798e842ddcb12c262f11cfacca70a8b84c6ea6fda30842a95a94cd8`; Subject/Issuer: CCA India 2022; validity 2022-02-02 থেকে 2042-02-02; self-issued CA certificate।
9. আপলোড করা CCA India 2022 SPL Root certificate-এর SHA-256: `b724689b79b2ef9421ef8f5cc733eb093851b170ee715177005a09f226d8c91a`; Subject/Issuer: CCA India 2022 SPL; validity 2022-09-20 থেকে 2042-09-20; self-issued CA certificate।
10. উভয় Root-এর সংশ্লিষ্ট CRL signature OpenSSL দিয়ে যাচাই হয়েছে (`verify OK`)। Standard Root CRL number 318 (0x013E), thisUpdate 2026-12-09 06:58:47 UTC, nextUpdate 2027-01-15 06:58:47 UTC। SPL Root CRL number 275 (0x0113), thisUpdate 2026-12-09 06:58:59 UTC, nextUpdate 2027-01-15 06:58:59 UTC।
11. Root ও CRL ফাইলগুলো এই চ্যাটে সরবরাহ করা হয়েছে; ব্যক্তিগত PDF বা পরিচয়পত্র repository-তে যোগ করা হয়নি।

**অফিসিয়াল উৎস:**
- Root list: https://cca.gov.in/root_certificate.html
- Root FAQ: https://cca.gov.in/root_ca_faq.html
- CCA 2022 CA directory: https://cca.gov.in/display_cert2022.php
- CCA 2022 SPL directory: https://cca.gov.in/display_cert2022_SPL.php
- nCode CA official certificate URL: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer

**এখনও বাকি:**
- [x] CCA India 2022 Root ও SPL Root binary সংগ্রহ এবং SHA-256 fingerprint গণনা।
- [x] ব্যবহারকারীর নিশ্চিতকরণ অনুযায়ী উভয় fingerprint CCA ইমেলের thumbprint-এর সঙ্গে exact match।
- [x] Root subject/issuer, validity ও CA certificate পরিচয় যাচাই; SPL certificate-টি Base64 PEM body থেকে DER decode করে পরীক্ষা।
- [x] উভয় Root CRL-এর issuer, CRL number, thisUpdate/nextUpdate এবং signature যাচাই।
- [ ] Official download provenance-এর archived evidence এবং email-এর মূল screenshot/body সংরক্ষণ।
- [ ] Root/CRL audit metadata commit করার আগে full audit script দিয়ে repository fixture format-এ পুনরায় পরীক্ষা।

**Trust rule:** third-party fingerprint listing বা TLS root-store status CCA-এর out-of-band thumbprint-এর বিকল্প নয়। এখনো কোনো root pin trusted manifest-এ যোগ করা হয়নি।

### ধাপ 2 — nCode CA ও Sub-CA 2022
স্ট্যাটাস: 🟡 official links identified; signer-specific CA/Sub-CA binaries and chain validation pending।
1. CCA থেকে nCode Solutions CA Certificate 2022 সংগ্রহ: https://cca.gov.in/cca/sites/default/files/files/nCode%20Solutions%20CA%202022.cer
2. nCode official repository থেকে nCode Solutions Sub-CA Certificate 2022 সংগ্রহ: https://www.ncodesolutions.com/repository.php
3. nCode CA installation manual অনুযায়ী candidate chain: CCA India 2022 → nCode CA 2022 → nCode Sub-CA 2022।
4. Root → CA → Sub-CA chain-এর issuer/subject, signature, validity, CA constraints ও key usage যাচাই।
5. প্রতিটি certificate-এর SHA-256 fingerprint ও source সংরক্ষণ।
6. PDF signer-এর প্রকৃত issuer/chain এই chain-এর সঙ্গে মেলে কি না যাচাই।
সতর্কতা: সব ভারতীয় DSC nCode chain ব্যবহার করে না; অন্য CA-এর signer-কে nCode chain দিয়ে trust করা যাবে না। nCode 2022 chain-কে CCA India 2022 SPL-এর অধীনে ধরা যাবে না।

### ধাপ 3 — CA ও Sub-CA CRL
স্ট্যাটাস: 🟡 official repository/endpoint identified; binary validation pending।
1. nCode repository থেকে সংশ্লিষ্ট 2022 CA ও Sub-CA CRL সংগ্রহ।
2. nCode FAQ-তে প্রকাশিত Sub-CA CRL endpoint: https://www.ncodesolutions.com/repository/ncodeca22subca1.crl
3. CA CRL-এর সঠিক 2022 URL repository থেকে শনাক্ত করতে হবে; generic CRL URL-কে নির্দিষ্ট issuer-এর প্রমাণ ধরা যাবে না।
4. CRL issuer, signature, thisUpdate/nextUpdate, freshness ও cRLSign permission যাচাই।
5. Certificate serial number revoked তালিকায় আছে কি না পরীক্ষা।
6. Missing, stale বা invalid CRL হলে status unknown/indeterminate রাখতে হবে।

### ধাপ 4 — OCSP
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. Signer certificate-এর AIA থেকে সঠিক OCSP responder নির্ধারণ।
2. Response signature, responder authorization, CertID ও freshness যাচাই।
3. good, revoked, unknown আলাদা করা।
4. Network failure বা stale response-এ good অনুমান নয়।
5. SSRF, timeout, DNS/IP restriction ও response-size সীমা পরীক্ষা।

### ধাপ 5 — pyHanko Trust ও Revocation Integration
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. যাচাইকৃত root/CA/sub-CA দিয়ে নিয়ন্ত্রিত trust bundle তৈরি ও pin করা।
2. PDF signer chain-এর path validation।
3. CRL/OCSP evidence থেকে per-certificate status নির্ভরযোগ্যভাবে নির্ণয়।
4. Arbitrary PDF URL fetch বন্ধ/নিয়ন্ত্রিত রাখা; নিরাপদ evidence ingestion।
5. Trust অনুপস্থিত, chain অসম্পূর্ণ বা revocation অজানা হলে verdict indeterminate।

### ধাপ 6 — Real Signed PDF Regression
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. অনুমতিপ্রাপ্ত ও ব্যক্তিগত তথ্য-মুক্ত signed PDF corpus তৈরি।
2. Valid, modified, expired, revoked, untrusted CA, incomplete chain, multiple signatures, timestamp ও encrypted PDF পরীক্ষা।
3. Poppler-কে সহায়ক তুলনা হিসেবে ব্যবহার; pyHanko backend test আলাদা।
4. Aadhaar/PAN বা ব্যক্তিগত PDF কখনো GitHub-এ commit/upload নয়।
সম্পন্নের প্রমাণ: test matrix ও reproducible regression report।

### ধাপ 7 — Security ও Resource-Limit Review
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Upload/body size, temp-file cleanup, CPU/memory/time/concurrency limits, rate limit, SSRF, malicious PDF, dependency vulnerabilities, TLS, secrets, privacy-safe logs, monitoring ও incident response যাচাই।

### ধাপ 8 — UI/API End-to-End QA
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Integrity, signature validity, trust, expiry ও revocation আলাদা দেখানো; unknown কখনো Valid নয়; single-file, errors, large file, mobile/desktop ও accessibility পরীক্ষা। Batch UI/API বাস্তবায়ন না থাকলে feature দাবি নয়।

### ধাপ 9 — Render Staging ও Production Release
স্ট্যাটাস: ⬜ অপেক্ষমাণ
Render config, environment/secrets, staging/manual deploy, health/logs/smoke tests ও rollback পরীক্ষা। সব gate পাস এবং মালিকের অনুমোদনের পরেই production deploy।

## বাধ্যতামূলক Release Gates
- [ ] CCA Root binary ও out-of-band fingerprint নিশ্চিত
- [ ] সংশ্লিষ্ট CA/Sub-CA chain cryptographically validated
- [ ] CRL/OCSP revocation evidence cryptographically verified
- [ ] Real signed-PDF regression suite পাস
- [ ] Security review ও production config অনুমোদিত
- [ ] End-to-end QA পাস
- [ ] Staging deployment ও rollback test পাস

## Verdict Policy
- সব gate পাস না হওয়া পর্যন্ত final_valid_verdict_enabled=false।
- Integrity valid মানেই signer trusted বা unrevoked নয়।
- Revocation evidence missing/stale/unverified হলে unknown বা indeterminate; good নয়।
- প্রতিটি completed task-এর evidence, test, commit/PR ও date নিচের log-এ যোগ করতে হবে।

## কাজের অগ্রগতি লগ
| তারিখ | ধাপ | কাজ | প্রমাণ/Commit/PR | ফলাফল | পরবর্তী কাজ |
|---|---|---|---|---|---|
| 2026-12-16 | পরিকল্পনা | ধাপে ধাপে roadmap তৈরি | PR #435 | Draft PR-এ নথি | ধাপ 1 |
| 2026-12-16 | ধাপ 1 | দুই Root certificate ও matching Root CRL সংগ্রহ; SHA-256 এবং CRL signature যাচাই | Uploaded CCA cert/CRL files; CCA email fingerprint match confirmed by user | উভয় Root fingerprint exact match (user confirmation); দুই CRL signature `verify OK`; CRL #318/#275, nextUpdate 2027-01-15 | nCode CA/Sub-CA chain ও issuer-specific revocation যাচাই |

## Official / Primary Sources
- CCA Root: https://cca.gov.in/root_certificate.html
- CCA Root FAQ: https://cca.gov.in/root_ca_faq.html
- CCA RCAI 2022: https://cca.gov.in/display_cert2022.php
- CCA RCAI 2022 SPL: https://cca.gov.in/display_cert2022_SPL.php
- nCode Repository: https://www.ncodesolutions.com/repository.php
- nCode CA/Sub-CA installation manual: https://www.ncodesolutions.com/images/pdf/CA_CCA-Chain-Installation-Manual.pdf
- CCA IOG: https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- pyHanko validation guide: https://docs.pyhanko.eu/en/v0.37.0/lib-guide/validation/general-api.html

নিয়ম: প্রতিটি ধাপ শেষ হলে এই ফাইল আপডেট হবে—তারিখ, পরিবর্তন, test/evidence, commit/PR, কী বাকি এবং পরবর্তী ধাপ উল্লেখ করে। অনুমতি ছাড়া homepage/header/hero, calculators বা protected workflows পরিবর্তন করা হবে না।
