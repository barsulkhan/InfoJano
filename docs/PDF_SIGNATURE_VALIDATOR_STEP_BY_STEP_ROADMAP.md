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
স্ট্যাটাস: ⬜ বাকি
1. CCA-এর অফিসিয়াল Root Certificate পেজ থেকে প্রযোজ্য binary certificate সংগ্রহ।
2. স্থানীয়ভাবে SHA-256 fingerprint গণনা।
3. verifyroot@cca.gov.in-এ CCA-এর প্রকাশিত পদ্ধতিতে fingerprint পাঠিয়ে out-of-band confirmation নেওয়া।
4. Validity, Basic Constraints, Key Usage, self-signature এবং issuer/subject যাচাই।
5. Certificate, fingerprint, source URL, তারিখ ও confirmation evidence নথিভুক্ত।
সম্পন্নের প্রমাণ: অফিসিয়াল binary + স্বাধীনভাবে নিশ্চিত fingerprint + verification log।

### ধাপ 2 — nCode CA ও Sub-CA 2022
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. CCA Under RCAI 2022 থেকে nCode Solutions CA Certificate 2022 সংগ্রহ।
2. nCode official repository থেকে nCode Solutions Sub-CA Certificate 2022 সংগ্রহ।
3. Root → CA → Sub-CA chain-এর issuer/subject, signature, validity, CA constraints ও key usage যাচাই।
4. প্রতিটি certificate-এর SHA-256 fingerprint ও source সংরক্ষণ।
5. PDF signer-এর প্রকৃত issuer/chain এই chain-এর সঙ্গে মেলে কি না যাচাই।
সতর্কতা: সব ভারতীয় DSC nCode chain ব্যবহার করে না; অন্য CA-এর signer-কে nCode chain দিয়ে trust করা যাবে না।

### ধাপ 3 — CA ও Sub-CA CRL
স্ট্যাটাস: ⬜ অপেক্ষমাণ
1. nCode repository থেকে সংশ্লিষ্ট 2022 CA ও Sub-CA CRL সংগ্রহ।
2. CRL issuer, signature, thisUpdate/nextUpdate, freshness ও cRLSign permission যাচাই।
3. Certificate serial number revoked তালিকায় আছে কি না পরীক্ষা।
4. Missing, stale বা invalid CRL হলে status unknown/indeterminate রাখতে হবে।
5. CRL refresh, cache expiry ও audit logging পরিকল্পনা।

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
| 2026-12-16 | পরিকল্পনা | ধাপে ধাপে roadmap তৈরি | এই নথি | পরিকল্পনা তৈরি | ধাপ 1 শুরু |

## Official / Primary Sources
- CCA Root: https://cca.gov.in/root_certificate.html
- CCA Root FAQ: https://cca.gov.in/root_ca_faq.html
- CCA RCAI 2022: https://cca.gov.in/display_cert2022.php
- nCode Repository: https://www.ncodesolutions.com/repository.php
- CCA IOG: https://cca.gov.in/sites/files/pdf/guidelines/CCA-IOG.pdf
- pyHanko validation guide: https://docs.pyhanko.eu/en/v0.37.0/lib-guide/validation/general-api.html

নিয়ম: প্রতিটি ধাপ শেষ হলে এই ফাইল আপডেট হবে—তারিখ, পরিবর্তন, test/evidence, commit/PR, কী বাকি এবং পরবর্তী ধাপ উল্লেখ করে। অনুমতি ছাড়া homepage/header/hero, calculators বা protected workflows পরিবর্তন করা হবে না।