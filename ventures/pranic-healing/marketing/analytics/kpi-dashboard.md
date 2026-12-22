# KPI dashboard, weekly report and decision gates (WP4)

Owner: paid-growth-analyst. Tool: **Looker Studio (free)**, one report, three pages. Targets come from `docs/00` and `docs/01` §1; event and conversion names from `docs/05` and `tracking-plan.md`.

## 1. Data sources (all free)

| Id | Source | Connector | Holds |
| --- | --- | --- | --- |
| DS1 | Google Ads account | Native "Google Ads" | Campaign, date, clicks, impressions, cost; conversions by conversion name |
| DS2 | GA4 property | Native "Google Analytics" | Events (`05` §2) with custom dimensions, key events, session source/medium, `currency` |
| DS3 | Google Sheet **"PH – Revenue log"** | Native "Google Sheets" | Tab `payments`: date, offer_id, amount, currency, amount_usd, market (US/UK/OTHER), client_ref (Brevo contact id), new_client (TRUE on first paid purchase), source (`google_ads`, `organic`, `community`, `referral`, `marketplace`, from Brevo `UTM_SOURCE`/`LEAD_SOURCE`). Tab `members`: month, active_members, joined, cancelled. Tab `events`: month, meditation registrations, attendees. Tab `fx`: month, GBP→USD |
| B1 | Blend DS1 × DS1 | join on Campaign + Date | Left: clicks, cost. Right: Conversions filtered to Conversion name IN ("Book – Discovery call", "Book – Paid session") renamed **Bookings**. (Ads cannot show clicks and conversion-name segments in one table, hence the blend.) |
| B2 | Blend B1 × DS3 | join on Month | Ads cost by month with new paying clients where `source = google_ads` → CAC |

Calculated fields: `Market = REGEXP_EXTRACT(Campaign, "^(US|UK)")` · `Click→booking = SUM(Bookings) / SUM(Clicks)` · `Cost per booking = SUM(Cost) / SUM(Bookings)` · `CAC (ads) = SUM(Cost) / SUM(new_client_ads)` · `Month index = DATE_DIFF(Month, launch month) + 1` (launch month as a report parameter).

## 2. Tiles

### Page 1 — Paid funnel (weekly use)

| # | Tile | Chart | Data source | Reference lines / targets |
| --- | --- | --- | --- | --- |
| 1 | Spend this month vs budget | Scorecard + bullet | DS1 | $600 (months 1–6) / $1,000 (7–12), parameter |
| 2 | **Click→booking rate**, weekly, by market | Time series | B1 | **2% fix line** (red, dashed) · **4% target line** (green) |
| 3 | Clicks since launch / since last landing-page fix, with cumulative click→booking | Scorecard + gauge to 1,000 | B1 | Gate 1 trigger at 1,000 clicks; rate vs 2% |
| 4 | **Cost per booking — US** by campaign, monthly | Bar | B1, filter Market = US | **$55** line |
| 5 | **Cost per booking — UK** by campaign, monthly | Bar | B1, filter Market = UK | **$25** line |
| 6 | Daily spend vs daily budget, by campaign | Line | DS1 | $19.70 / $32.85 total |
| 7 | Bookings by type (discovery vs paid session), by market | Stacked column | DS1 conversions by name | ~17 / month |
| 8 | Search terms with cost > $10 and 0 bookings | Table | DS1 (search term report) | → add negatives |

### Page 2 — Revenue and gates (monthly use)

| # | Tile | Chart | Data source | Reference lines / targets |
| --- | --- | --- | --- | --- |
| 9 | **Monthly revenue (USD)**, all sources, by month index | Column + trailing-3 line | DS3 `payments` | **$2,000** stop floor · **$3,550 Gate 2 (m6)** · **$7,900 Gate 3 (m12)** · $3,290 conservative m12 |
| 10 | **Gate status** (Gate 0–3: PASS / FIX / HOLD / STOP per §4) | Table with conditional colour | DS3 + B2 | rules in §4 |
| 11 | **Gate 2 stop-rule tile**: m6 revenue and ads CAC side by side; red "STOP PAID ADS" when revenue < $2,000 **and** CAC > $140 | Scorecards + conditional text | DS3, B2 | $2,000; $140 (= half of $280 client value) |
| 12 | **Members** (active, joined, cancelled) | Column + line | DS3 `members` | 100 by month 12 |
| 13 | New paying clients per month, by source | Stacked column | DS3 | 17 / month |
| 14 | CAC (ads) vs client value | Scorecard | B2 | $280 value; $140 half-value line |

### Page 3 — Leading indicators (monthly)

| # | Tile | Data source | Target (`01` §1) |
| --- | --- | --- | --- |
| 15 | Leads by `form_id` and `lead_market` (`generate_lead`) | DS2 | 80 meditation registrations/month by month 3 |
| 16 | Attendance rate (attendees ÷ registrations) | DS3 `events` | 25% |
| 17 | `booking_complete` by session source/medium (community vs cpc vs organic) | DS2 | 10% of attendees book |
| 18 | `audio_download` → booking within 30 days | DS2 (user exploration) + DS3 | 3% |
| 19 | `currency_change`, `faq_open` top FAQs, `cta_click` by `cta_location` | DS2 | evidence for landing-page fixes |

## 3. Weekly report (copy into `pm/` or email each Monday, ≤ 20 min)

```
Week of <yyyy-mm-dd>   Month index <n>   Ads budget phase <$600 | $1,000>

PAID FUNNEL            US            UK            Total     Target
Spend (week / MTD)     $__ / $__     $__ / $__     $__       $600/mo
Clicks                 __            __            __        ~100/wk
Bookings (disc+paid)   __ (__+__)    __ (__+__)    __        ~4/wk
Click→booking          __%           __%           __%       ≥4% (fix <2%)
Cost per booking       $__           $__           $__       $55 US / $25 UK
Clicks since last LP fix: ____ / 1,000      cumulative rate: __%

LEADS & CLIENTS
Meditation registrations __   Audio downloads __   Workshop enquiries __
New paying clients (all / from ads) __ / __   Members (active) __
Revenue MTD $____   (month-6 gate $3,550; month-12 gate $7,900)

CHECKS   [ ] search terms reviewed, __ negatives added
         [ ] all assets Eligible (no health/misrepresentation disapprovals)
         [ ] conversions recording (Ads count ≈ GA4 booking_complete count ±20%)
         [ ] standing stop rules (§4.4) — any triggered? ____

DECISIONS (max 3): 1. ____  2. ____  3. ____
```

## 4. Decision gates and stop rules (concrete thresholds)

Source: `00` roadmap and funnel sections — "Gates 1 to 3 track the base case: about $3,550 in month 6 and $7,900 in month 12"; "if fewer than 2% of the first 1,000 clicks book, fix the landing page before spending more"; "if revenue is under $2,000 a month at month 6 and acquisition costs more than half of client value, stop paid ads". The plan's gate figure itself was not copied into `docs/00`, so the Gate 1 timing and the HOLD bands below are my derivation — **PM to confirm against the source doc**.

Definitions: *Revenue* = calendar-month cash received, all sources, USD (GBP at the `fx` tab rate). *Booking* = Book – Discovery call + Book – Paid session. *CAC (ads)* = Google Ads cost ÷ new paying clients whose source is `google_ads`, both over the last 3 months. *Client value* = $280 (3.5 sessions × $80).

### 4.1 Gate 0 — before any spend
PASS only when all are true: IIS written OK on name use and method description (`{{MCKS_ATTRIBUTION}}`); certification level confirmed (`{{CERT_LEVEL}}`); legal review of site and ads done; compliance review verdict "go"; tracking QA script (`tracking-plan.md` §6) passes. Otherwise campaigns stay Paused.

### 4.2 Gate 1 — funnel proof (at 1,000 paid clicks; expected ~week 10, check no later than end of month 3)

| Cumulative click→booking on the first 1,000 clicks | Decision |
| --- | --- |
| **< 2%** | **FIX**: pause all campaigns, fix the landing pages (speed, price clarity, booking step), relaunch; counter resets and a fresh 1,000-click window starts |
| 2.0–3.9% | CONTINUE at $600; one landing-page A/B change per fortnight; no budget increase |
| ≥ 4.0% | PASS: on plan; Meta test (policy notes §4) allowed |
| plus: cost per booking > 1.5× target ($83 US / $38 UK) in a market | pause that market's worst ad group, keep the rest |

### 4.3 Gate 2 — month 6 (also the stop rule)

| Month-6 revenue | CAC (ads) | Decision |
| --- | --- | --- |
| ≥ $3,550 | ≤ $280 | **PASS** → months 7–12 at $1,000/month (`google-ads-build.md` §4) |
| ≥ $3,550 | > $280 | HOLD ads at $600 (practice grows, ads lose money): fix CPA before scaling |
| $2,000–3,549 | ≤ $140 | HOLD at $600; fix the weakest funnel step; re-test at month 8 against $4,500 |
| $2,000–3,549 | > $140 | HOLD at $600 and cut the worst-CPA campaign; re-test at month 8 |
| < $2,000 | ≤ $140 | HOLD at $600 (ads work, volume is the problem: push community and referrals) |
| **< $2,000** | **> $140** | **STOP paid ads**; run on referrals, community and organic only (plan rule) |

### 4.4 Gate 3 — month 12

| Month-12 revenue | Decision |
| --- | --- |
| ≥ $7,900 | PASS → year-2 ads at $1,500/month; consider associate healers (upside capacity) |
| $3,290–7,899 | HOLD at $1,000; reallocate to campaigns with CPA ≤ target |
| < $3,290 (below conservative case) | Cut ads to $600 and apply the Gate 2 stop-rule test (CAC > $140 → stop) |

### 4.5 Standing stop rules (checked weekly)

1. A campaign spends 3× its target cost per booking ($165 US / $75 UK) with **zero** bookings → pause it and review search terms and landing page.
2. Ads records 0 conversions for 7 days while GA4 shows `booking_complete` → tracking is broken: pause spend until fixed.
3. Two or more assets disapproved under healthcare or misrepresentation policy → pause the ad group and rewrite (policy notes §2).
4. The healer reports US mornings above 4 a week or replies taking > 24 h → narrow the ad schedule before anything else (capacity risk in `00`).
