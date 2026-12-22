# Agent efficiency log

Kept by the project manager. One row per agent run. Score = criteria met ÷ criteria set, minus 10 points per rework loop and per charter violation.

| Run | Agent | Phase | Wall time | Tokens | Tool calls | Criteria met / set | Rework | Violations | Score | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | scope-architect | 1 | 9m 26s | 181k | 16 | 4 / 4 | 0 | 0 | 100 | Tight docs (980 lines incl. brief), decisive stack (Astro 5 + Cloudflare Pages, ~$8/mo), flagged PayPal fee risk vs plan. Two hand-offs routed: charter ownership of faqs/events/testimonials (applied by PM); referral terms → copywriter (after WP5). |
| 2 | seo-specialist | 2 | 9m 41s | 193k | 33 (limit 70) | 8 / 8 | 0 | 0 | 100 | Verified: banned-term grep clean, 4 articles 1,164–1,230 words. Used 4 Semrush calls (in budget), labelled every figure. Built a reusable `seo-check.py` for QA. Hand-offs queued: page titles/H1s → copywriter; canonical on `?cur=` → web-dev; IIS check on method history wording. |
| 3 | paid-growth-analyst | 2 | 10m 16s | 195k | 18 (limit 60) | 8 / 8 | 0 | 0 | 100 | Verified: `check_ads.py` PASS (8 RSAs, 64 keywords, 286 negatives, budgets $599 / $999 a month). Generator script keeps CSV and doc in sync. Most efficient run so far by tool calls. |
| 4 | brand-copywriter | 2 | 10m 30s | 202k | 21 (limit 80) | 9 / 9 | 0 | 0 | 100 | Verified: 23 pages, 9 offers, 21 FAQs, 3 events; price grep clean; banned terms only in exempt legal/safety files. Wrote its own schema validator (moved to `pm/tools/validate_content.py` for QA). SEO title hand-off arrived after it started — routed as a follow-up on the same agent (resume, not rerun). |
| 5 | crm-automation-specialist | 2 | 13m 57s | 220k | 20 (limit 60) | 9 / 9 | 0 | 0 | 100 | Verified: 7 sequence files (43 emails), WhatsApp, referral with terms block; banned-term grep clean. Longest run of phase 2 but heaviest output. Flagged Brevo 300/day cap and Make ops estimate. |
| 4b | brand-copywriter (resume) | 2 | 1m 06s | 211k (cached context) | 3 | 2 / 2 | 0 | 0 | 100 | Resumed with context instead of a fresh run: SEO titles on 15 pages + referral terms. Validator 0 errors. Programme offer titles left for a later pass (minor). |
| 6 | web-developer | 2 | 18m 38s | 250k | 49 (limit 120) | 10 / 10 | 0 | 0 | 100 | Verified by PM: `build:fixtures` 29 pages, `npm test` 9/9 pass, real-content `build` 31 pages. Home JS 4.4 KB gz. Proactively fixed a real-content JSON-LD token bug found by building against the copywriter's files. Longest run, as expected for the build package. |
