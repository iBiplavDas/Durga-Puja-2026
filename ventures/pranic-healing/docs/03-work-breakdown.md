# 03 · Work breakdown

Phase 2 packages (WP1–WP5) run **in parallel** and talk only through `04-content-contract.md` and `05-tracking-contract.md`. Phase 3 (WP6, WP7) starts when all of phase 2 reports. Paths relative to `ventures/pranic-healing/`. One session ≈ one focused agent run; a reviewer checks every criterion by opening files or running a command.

## 0. Shared rules for every package

- Read `pm/TEAM-CHARTER.md`, then `docs/01`, and the contract(s) named in your inputs. Do not wait for, or message, other agents.
- Report in the charter format; list every placeholder you used.
- **Banned-term check** (copy, articles, ads, emails, WhatsApp). This must return nothing outside the exempt files:
  ```
  grep -rniE "\b(cure[sd]?|curing|treat(s|ed|ing|ment)?|diagnos\w*|disease|illness|cancer|diabetes|depression|anxiety|ptsd|infertility|pain|guarantee\w*|clinically|proven|miracle|100 ?%|instant(ly)?)\b" <your files>
  ```
  Exempt, in negation only ("does not diagnose or treat"): `pages/disclaimer.md`, `pages/terms.md`, `pages/privacy.md`, FAQs with `category: safety`. Say "stress", "worry", "calm", "rest", "emotional wellbeing", "support alongside medical care".
- Prices: site copy uses `{{PRICE:…}}`; ads/emails may type prices but only the charter's values.

## WP1 · web-developer — site build on fixtures

| | |
| --- | --- |
| Objective | A static Astro 5 site that renders every page from content collections, captures leads, respects consent and emits the tracking contract — proven on sample content |
| Inputs | `docs/02` §1, `docs/04` (all), `docs/05` §1–5, `docs/01` §4 |
| Outputs | `site/package.json` (scripts `dev`, `build`, `build:fixtures`, `placeholders`, `test`, `preview`), `site/astro.config.mjs`, `site/src/content.config.ts`, `site/src/config/{ids.ts,founder.json,commerce.ts,features.ts,images.ts,analytics.ts}`, `site/src/{layouts,components,pages,lib,assets,styles}/**`, `site/functions/api/lead.ts`, `site/public/downloads/guided-meditation.mp3` (short silent placeholder), `site/fixtures/content/**`, `site/scripts/placeholders.mjs`, `site/README.md` |
| Time box | 1 session (~2 h, ≤ 120 tool calls) |

Acceptance criteria
1. `cd site && npm ci && npm run build:fixtures` exits 0 (includes `astro check`, 0 errors).
2. `dist/` contains every URL in `01` §4 (23 page ids, 4 programme pages, blog index and fixture posts); `sitemap-index.xml` lists only indexable pages; `robots.txt` exists; landing and thank-you pages carry `noindex`.
3. `src/content.config.ts` matches `04` §3; removing a required page fixture or adding `{{NOT_A_TOKEN}}` makes the build fail.
4. Prices render only from `commerce.ts` in USD and GBP; `?cur=gbp` and the switcher change all prices without reload; `npm run placeholders` lists unresolved tokens and `SETUP:` links; `STRICT_PLACEHOLDERS=1` fails the build.
5. Consent default `gtag` snippet appears before the GTM snippet in `<head>` of every built page; banner has Accept all / Reject all / Settings of equal weight; empty GTM ID in `analytics.ts` → no GTM script emitted.
6. All 11 events in `05` §2 exist in `src/lib/analytics.ts` and are wired to the stated triggers (thank-you pages fire `booking_complete` / `purchase` / `generate_lead` with dedupe).
7. `npm test` runs unit tests of the lead handler covering: valid JSON → 200, form post → 303, missing email → 422, honeypot and `t` < 3 s → silent success, no `BREVO_API_KEY` → success without network.
8. Every form posts to `/api/lead` and works with JS disabled; fields and hidden attribution fields match `05` §4–5.
9. JSON-LD per page type as in `02` §1 (Organization + WebSite on all, Person on about, Service + Offer on offer pages, FAQPage on FAQ, BlogPosting + BreadcrumbList on posts) parses as valid JSON; no LocalBusiness, no AggregateRating.
10. Home page ships ≤ 50 KB gzipped JS excluding GTM; images via `astro:assets` with width/height; one `h1` per page; all inputs labelled. `site/README.md` documents Cloudflare Pages settings and env vars.

## WP2 · brand-copywriter — voice and all site copy

| | |
| --- | --- |
| Objective | Real, compliant, conversion-focused copy for every page and offer, written to the content schema |
| Inputs | `docs/00`, `docs/01` §1–5, `docs/04` §1–5, §8 |
| Outputs | `marketing/brand/voice-guide.md`, `marketing/brand/messaging.md`, `site/src/content/pages/*.md` (23), `site/src/content/offers/*.md` (9), `site/src/content/faqs/*.md` (≥ 18), `site/src/content/events/*.md` (3), no testimonials |
| Time box | 1 session (~90 min) |

Acceptance criteria
1. All 23 page files and 9 offer files exist; every frontmatter field matches `04` §3 (types, enums, max lengths, `updated` on legal pages).
2. `grep -rnE "[\$£€][0-9]" site/src/content/{pages,offers,faqs,events}` returns nothing (prices via `{{PRICE:…}}` only).
3. Banned-term check (§0) clean.
4. Founder facts appear only as `04` §5 tokens; each file using `{{MCKS_ATTRIBUTION}}` or `{{TWIN_HEARTS_NAME}}` has a `founder_confirm` note.
5. Every page describing sessions, programmes or membership includes a `disclaimer_note` block; `disclaimer.md` covers: complements medical care, no diagnosis, never stop medication, see a doctor for worrying symptoms, the US written-disclosure statement.
6. `privacy.md` names every processor in `02` §2 that touches personal data, the data per form in `05` §5, lawful bases, explicit consent for intake health information, retention, rights, international transfers, and a cookie table matching `05` §1. `terms.md` covers booking, 24-hour rescheduling, refunds, membership cancellation, 18+.
7. Both landing pages use `template: landing`, repeat one primary CTA ≥ 2 times, and put the primary keyword from `01` §4 in the `h1`.
8. ≥ 18 FAQs covering all 7 categories, answers ≤ 120 words; 3 monthly `free-meditation` events (Jan–Mar 2027, IST) with `founder_confirm` notes.
9. `voice-guide.md` contains: voice traits, use/avoid word list, claims do/don't table with rewrites, diaspora vs Western tone notes, the four outcomes reworded as wellbeing.

## WP3 · seo-specialist — keyword map, technical checklist, launch articles

| | |
| --- | --- |
| Objective | Organic plan aimed at the weak UK SERP and US explainer gap, plus 4 launch articles that pass the schema |
| Inputs | `docs/00` (demand, competitor sections), `docs/01` §4, `docs/04` §3 (blog), §4–5 |
| Outputs | `marketing/seo/keyword-map.md`, `marketing/seo/technical-checklist.md`, `marketing/seo/content-calendar.md`, `marketing/seo/off-page.md`, `site/src/content/blog/*.md` (4) |
| Time box | 1 session (~75 min) |

Acceptance criteria
1. Keyword map gives every indexable URL in `01` §4 one unique primary keyword (no two pages share one) with intent and market (US/UK/both).
2. 4 articles validate against the `blog` schema; 1,000–1,600 words each; ≥ 3 internal links to `/sessions/`, `/programmes/…`, `/free-meditation/` or `/book/`; 3–5 `faq` entries; `draft: false`.
3. ≥ 2 articles have `market: uk`; at least one targets "pranic healing vs reiki" or equivalent comparison intent.
4. Banned-term check (§0) clean; author and credentials only via tokens.
5. Technical checklist lists ≥ 12 pass/fail checks QA can run against `site/dist` (unique titles, length limits, canonical, sitemap contents, noindex rules, JSON-LD parse, image `alt`, internal links, 404, robots), each with the command or method.
6. Content calendar: 12 further topics for months 1–6 with keyword, market, funnel stage and internal-link target.
7. Off-page list ≤ 1 page: marketplaces (Heallist, Luminara), UK directories, diaspora directories, YouTube/Instagram meditation clips — each with action and owner.
8. A one-paragraph decision on hreflang (single English site, currency switch; no hreflang until CA/AU) recorded in the checklist.

## WP4 · paid-growth-analyst — Google Ads build, tracking plan, KPI dashboard

| | |
| --- | --- |
| Objective | A ready-to-enter Google Ads account and a GTM/GA4 plan that measure the 4% click-to-booking target and CPA by market |
| Inputs | `docs/00` (funnel math, budget, hours), `docs/01` §1, §4–5, `docs/05` (all) |
| Outputs | `marketing/paid/google-ads-build.md`, `marketing/paid/ads-policy-notes.md`, `marketing/analytics/tracking-plan.md`, `marketing/analytics/kpi-dashboard.md` |
| Time box | 1 session (~75 min) |

Acceptance criteria
1. Campaigns US-Pranic, US-Energy, UK-Pranic, UK-Energy (or a justified merge) with daily budgets summing to $600/month for months 1–6 and a $1,000/month plan for months 7–12; ad schedule matches the healer's hours in `00`; location targeting "presence".
2. Keywords include "pranic healing", "energy healing", "distance healing" variants (phrase/exact); ≥ 30 negatives (e.g. course, training, certification, jobs, free, cure, cancer).
3. Each ad group has an RSA with 15 headlines ≤ 30 chars and 4 descriptions ≤ 90 chars, with a character-count column; banned-term check clean.
4. Final URLs point only to `/lp/stress-relief/` or `/lp/pranic-healing-online/` with `?cur=usd|gbp`; auto-tagging on.
5. Tracking plan maps every event in `05` §2 to a GTM trigger, GA4 event and (where listed) Google Ads conversion, using the exact names and params; each tag states its consent requirement.
6. Conversion actions table: name, primary/secondary, value, counting (one per click for leads, every for purchases), click window.
7. KPI dashboard spec (Looker Studio, free) shows click→booking rate against the 2% fix and 4% target lines, CPA vs $55 US / $25 UK, monthly revenue vs Gate 1–3 ($3,550 m6, $7,900 m12), Gate 2 stop rule, members count; data source per tile.
8. Policy notes: Google health-in-personalised-ads limits (no health-based remarketing lists), wellbeing-only copy, Meta mapping for later; Meta Pixel stays off.

## WP5 · crm-automation-specialist — Brevo, sequences, WhatsApp, referral

| | |
| --- | --- |
| Objective | Lead nurture and client lifecycle that turns free-meditation and audio leads into bookings and members |
| Inputs | `docs/00` (segments, referral credit), `docs/01` §4–5, `docs/05` §4–6 |
| Outputs | `marketing/crm/brevo-setup.md`, `marketing/crm/automations.md`, `marketing/email/{meditation-registration,audio-nurture,post-discovery,post-intro,member-onboarding,win-back,workshop-follow-up}.md`, `marketing/whatsapp/templates.md`, `marketing/referral/programme.md` |
| Time box | 1 session (~75 min) |

Acceptance criteria
1. Brevo attributes and lists use the exact names in `05` §6 (extra attributes allowed if the lead API does not need to write them, e.g. `REFERRER_CODE`); sender domain auth (SPF, DKIM, DMARC) steps listed.
2. Each email: trigger, delay, audience filter, subject ≤ 50 chars, preview text, body, one CTA to a URL from `01` §4 with UTMs per `05` §4, exit condition.
3. Marketing emails filter on `MARKETING_OPTIN = true`; transactional (confirmation, reminders, audio delivery) are marked as such; every marketing email has an unsubscribe footer.
4. Meditation reminders (T-24 h, T-1 h) show the time in UK, US Eastern, US Pacific and IST; a post-event email offers discovery call, intro and membership.
5. Audio nurture = 5 emails over 14 days ending in an intro-session offer; post-intro sequence offers the matching 6-week track.
6. Make.com scenarios (Cal.com booking/cancel webhooks, PayPal payment/subscription events → `STAGE`, `OFFER_LAST`, lists) step by step, with estimated ops/month ≤ 1,000.
7. WhatsApp: opt-in only, ≤ 5 templates, broadcast-list rules, a "no medical advice by message" line.
8. Referral: 1 free session per 2 referred paying clients; how referrals are captured (Cal.com booking question + `REFERRER_CODE`), when credit is issued, limits, and terms text handed to the copywriter via the PM.
9. Banned-term check (§0) clean; prices typed only at charter values; a ≤ 30-minute weekly CRM routine for the healer.

## WP6 · compliance-reviewer (phase 3)

| | |
| --- | --- |
| Objective | Go / no-go on claims, trademarks, privacy and consent before anything goes live |
| Inputs | Charter, `docs/00` regulation section, all WP2–WP5 outputs, built `site/dist` |
| Outputs | `pm/reviews/compliance-01.md` |
| Time box | 1 session (~60 min) |

Acceptance criteria
1. Every file under `site/src/content/**`, `marketing/paid/**`, `marketing/email/**`, `marketing/whatsapp/**` reviewed (file list included).
2. Each finding: file:line, rule (charter #, UK CAP code / ASA guidance, US disclosure, Google or Meta policy, GDPR), severity (blocker / major / minor), suggested rewrite.
3. Banned-term check re-run with results pasted.
4. Trademark use (method attribution, Twin Hearts) and testimonial status checked.
5. Consent behaviour checked in `dist` (defaults before GTM, equal-weight buttons) and privacy policy processor list checked against `02` §2.
6. Clear verdict: go / go with fixes / no-go, with the blocker list routed per file owner.

## WP7 · qa-integrator (phase 3)

| | |
| --- | --- |
| Objective | Real content + code build green and verified against the contracts |
| Inputs | All docs, all outputs, WP3 technical checklist, WP6 findings |
| Outputs | Fixes anywhere (each logged), `pm/reviews/qa-01.md` |
| Time box | 1 session (~90 min) |

Acceptance criteria
1. `cd site && npm ci && npm run build && npm test` exit 0 on real content; `npm run build:fixtures` still exits 0.
2. All URLs in `01` §4 present in `dist`; 0 broken internal links (script or crawler output pasted).
3. WP3 technical checklist run with pass/fail per check.
4. Every `05` §2 event name found in built JS; lead handler field names match `05` §5; Brevo attribute names in the handler match `05` §6.
5. `npm run placeholders` output pasted as the launch to-do list.
6. Every cross-area edit logged with file, reason and owner notified.
7. Compliance blockers from WP6 resolved or listed as open with owner.
