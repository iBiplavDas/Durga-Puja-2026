# CRO experiment backlog (post-launch)

Owner: cro-specialist. Metrics use event names from `docs/05-tracking-contract.md` only. Tool: GA4 + GTM split via a first-party cookie variant (`ph_exp`) or Cloudflare Pages split — no paid testing tool (charter rule 5). Compliance: every variant passes the voice-guide banned list and compliance review **before** it runs; no variant may use invented proof, countdowns, "spots left" or outcome claims.

## 1. Traffic reality and rules

- Paid traffic ≈ 419 clicks/month across both LPs in months 1–6 (`google-ads-build.md` §4). At a 4% booking baseline, detecting 4%→6% needs **1,863 visitors per arm** (α 0.05, power 0.8, two-sided); 4%→5% needs 6,746. So **booking rate cannot be the A/B decision metric in year 1.**
- Decide on the nearest high-volume micro-conversion (`booking_start`, `cta_click` with `cta_location`, `generate_lead`), and keep `booking_complete` as a guardrail (must not drop > 20% relative).
- Run one test per page at a time, 50/50, full weeks only (min 14 days, max 8 weeks), segment by market (US/UK) at read-out, never stop early on a peek.
- Big-swing blueprint changes (audit P0s) ship to 100%, not as tests; compare 4-week pre/post on `booking_complete ÷ sessions` with ad spend and schedule held constant, and say "directional" in the report.

Sample sizes per arm used below (α 0.05, power 0.8):

| Baseline → target | n per arm |
| --- | --- |
| 25% → 32% | 652 |
| 20% → 26% | 772 |
| 15% → 20% | 906 |
| 10% → 14% | 1,035 |
| 8% → 11% | 1,499 |

## 2. Backlog (ranked by ICE = impact × confidence × ease, each 1–5)

| # | Page | Hypothesis | Variant B (A = blueprint build) | Primary metric | Guardrail | Est. baseline → target | n / arm | ICE |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1 | LP stress | Showing the calendar in the hero removes one scroll and raises booking intent | Hero right column = booking panel (Intro tab) instead of photo; photo moves to section 6 | `booking_start` ÷ sessions | `booking_complete` | 15% → 20% | 906 | 80 |
| E2 | LP stress | Offering the free call as an equal tab (not a text link) lifts total first bookings because cautious Western visitors need a no-cost step | Booking panel default tab = Free 15-min call; hero CTA "Start with a free call" | `booking_start` (any offer) | `booking_complete` for `intro-session` (revenue mix) | 15% → 20% | 906 | 64 |
| E3 | All (mobile) | A sticky bar with price context beats a bare button | Sticky bar shows CTA only (no "30 min · {{PRICE}}" line) | `cta_click` where `cta_location = sticky` ÷ mobile sessions | `booking_start` | 10% → 14% | 1,035 | 60 |
| E4 | LP pranic | Diaspora visitors respond to language and family over method | H1 "Pranic healing in {{LANGUAGES}}, for you or your parents" (founder-confirmed languages only) | `cta_click` hero | `booking_start` | 25% → 32% | 652 | 48 |
| E5 | Home | Leading with the free meditation (lower commitment) grows total leads without cutting calls | Swap hero CTAs: [A] Join the free meditation, [T] Or book a free 15-min call | `generate_lead` + `booking_start` combined ÷ sessions | `booking_start` for discovery-call (≤ 20% drop) | 8% → 11% | 1,499 | 36 |
| E6 | Track pages | The `programme-value` comparison placed beside the hero price lifts pay-intent | Move `programme-value` to directly under hero | `begin_checkout` + `cta_click` (book_discovery) ÷ sessions | `faq_open` on price FAQ | 10% → 14% | 1,035 | 36 |
| E7 | Free meditation | Fewer visible fields raise sign-ups | Form = first name + email only (country hidden, auto from time zone; WhatsApp on thank-you page) | `generate_lead` (`form_id = meditation_signup`) ÷ sessions | Country captured ≥ 95% (Brevo) | 20% → 26% | 772 | 36 |
| E8 | LP stress | Healer face above the fold raises trust (run only once founder portrait exists) | Hero image = healer portrait + name chip, lifestyle photo moves down | `booking_start` | `booking_complete` | 15% → 20% | 906 | 32 |
| E9 | Sessions | Labelling the intro "Best first step" steers choice to the cheapest commitment | No tag; intro card not emphasised | `booking_start` with `offer_id = intro-session` share | total `booking_start` | 25% → 32% | 652 | 27 |
| E10 | Membership | A free-meditation path lowers bounce but may cannibalise joins | Remove [T] "Try the free monthly meditation first" | `begin_checkout` (`membership`) ÷ sessions | `generate_lead` | 8% → 11% | 1,499 | 18 |
| E11 | LPs | FAQ before booking panel answers safety objections earlier | Move P9 FAQ above P11 | `booking_start` | `faq_open` | 15% → 20% | 906 | 16 |
| E12 | Global | Accent CTA colour test (two warm hues) | Alternate accent hue (contrast rules held) | `cta_click` all ÷ sessions | none | 25% → 32% | 652 | 12 |

At ~210 LP sessions per LP per month, E1/E2/E8/E11 each need ~9 months on paid traffic alone. Run **E1 first** (highest ICE), pause E2 until E1 reads out, and run E3/E5/E7 on organic + paid combined, where volume is higher.

## 3. Qualitative checks (no sample size needed, start week 1)

- Microsoft Clarity (behind consent + `FEATURES.clarity`): heatmaps and 20 session replays per LP per fortnight — look for rage clicks on the booking panel tabs, dead clicks on infographics, scroll depth to `#book`.
- 1-question exit poll on `/book/` and LPs after 45 s idle (only with analytics consent): "What's stopping you from booking today?" (options: price · not sure it's for me · times don't suit · want to talk first · other).
- Discovery-call notes: founder logs the "what nearly stopped you booking?" answer in Brevo (`OFFER_LAST` note) — feeds new hypotheses.

## 4. Read-out template (`marketing/cro/test-<id>.md`)
Hypothesis · dates · traffic per arm by market · primary metric with 95% CI · guardrail · decision (ship / kill / iterate) · compliance sign-off ref.
