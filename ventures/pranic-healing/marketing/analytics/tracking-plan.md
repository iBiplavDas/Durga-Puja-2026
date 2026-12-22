# Tracking plan — GTM, GA4, Google Ads (WP4)

Owner: paid-growth-analyst. Implements `docs/05-tracking-contract.md` **without renaming anything**: event names, parameter names, consent keys and Ads conversion action names below are copied from `05`. The site (web-developer) pushes the events; this file says what GTM, GA4 and Google Ads do with them.

IDs (founder inputs, `01` §7): GTM container `{{GTM_ID}}` goes in `site/src/config/analytics.ts`; GA4 measurement ID `{{GA4_ID}}`, Ads ID `{{ADS_ID}}` and the six conversion labels `{{ADS_LABEL_*}}` live only inside GTM as Constant variables.

## 1. Consent Mode v2: basic in GB/EEA/CH, advanced elsewhere

Decision (PM, after compliance finding I-1 in `pm/reviews/compliance-01.md`): no Google tag sends anything, cookieless pings included, from a GB, EEA or CH visitor until that visitor grants the matching consent (PECR reg. 6, ePrivacy Art. 5(3)). Elsewhere the defaults are `granted`, so tags fire on load and stop only if the visitor rejects. The modelled-conversion benefit of advanced mode in the UK is close to zero at this spend (Google needs about 700 ad clicks per 7 days per country; the UK gets about 200 a month).

The site sets the consent defaults inline before GTM (`05` §1). The banner calls `gtag('consent','update',…)` and then pushes `consent_update`. GTM does **not** run its own banner or consent-default tag. The GTM loader itself still runs before consent so it can read consent state; that is on the legal-review list.

| Tag (type) | Consent setting in GTM | GB/EEA/CH before or without consent | Elsewhere |
| --- | --- | --- | --- |
| GA4 – Google tag (Google tag) | Built-in checks **+ Additional consent checks: require `analytics_storage`** | Does not fire, no request, no `_ga` cookie | Fires on load (default granted) |
| GA4 – Event – * (GA4 event) | **Require `analytics_storage`** | Does not fire | Fires |
| Ads – Conversion Linker | **Require `ad_storage`** | Does not fire, no `_gcl_*` cookie | Fires |
| Ads – * conversion tags (Google Ads Conversion Tracking) | **Require `ad_storage`** (built-in also checks `ad_user_data`) | Does not fire, no `googleads` or `doubleclick` request | Fires |
| Microsoft Clarity | **Not in GTM**: the site loads it only with Analytics consent and `FEATURES.clarity` (`05` §1) | Never loads | Loads only with consent |
| Meta Pixel | **Not in GTM at launch** (`FEATURES.metaPixel=false`). When added (month 4+): require `ad_storage`, fire only after Marketing consent | Never loads | Never loads without consent |

Firing after an "Accept" on the first page: the GA4 Google tag gets a second trigger, `CE – consent_update – analytics` (event `consent_update` AND `DLV – analytics` equals `true`), with tag firing option *Once per page*, so the first page view is recorded once the visitor accepts. Ads conversion events that happened before consent are not replayed: those conversions are lost by design.

No tag uses `ad_personalization`: there are no audiences (`marketing/paid/ads-policy-notes.md` §1).

### 1.1 What the site must emit (QA checks this in `dist`, `<head>`, before the GTM snippet)

```html
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
// 1) GB + EEA (30) + CH: everything off until the visitor chooses
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',
  ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted',
  region:['GB','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT',
          'LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','CH'],
  wait_for_update:500});
// 2) Everywhere else: measurement on by default; personalisation stays off (finding I-4)
gtag('consent','default',{analytics_storage:'granted',ad_storage:'granted',ad_user_data:'granted',
  ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted'});
// 3) Redact ad identifiers while ad_storage is denied; never pass gclid/consent state through URLs
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',false);
// 4) Re-apply a stored choice (localStorage.ph_consent) here with gtag('consent','update',…)
</script>
<!-- then the GTM snippet; no GTM <noscript> iframe (finding I-2) -->
```

QA pass conditions: the region block lists exactly 32 codes (GB, the 27 EU states, IS, LI, NO, CH); the region-less default comes **after** the region default; `ads_data_redaction` is `true`; `url_passthrough` is `false`; `ad_personalization` is `denied` in both blocks and is granted only by an explicit Marketing opt-in. The current `Layout.astro:36` already emits block 1; blocks 2–3 and the I-4 change belong to web-developer.

## 2. GTM variables

| Variable | Type | Value |
| --- | --- | --- |
| `DLV – page_type`, `DLV – currency` | Data Layer v2 | `page_type`, `currency` (on every event) |
| `DLV – cta_id`, `DLV – cta_location`, `DLV – offer_id`, `DLV – provider`, `DLV – value`, `DLV – booking_uid`, `DLV – transaction_id`, `DLV – form_id`, `DLV – lead_market`, `DLV – file_name`, `DLV – faq_id`, `DLV – method`, `DLV – from`, `DLV – to`, `DLV – analytics`, `DLV – marketing` | Data Layer v2 | same-named key from `05` §2 |
| `CJS – Ads booking value` | Custom JS | `offer_id === 'discovery-call' ? (currency === 'GBP' ? 30 : 40) : Number(value)` — so the Ads value is right whatever the site sends for the free call |
| `LT – Lead value` | Lookup on `DLV – form_id` | `meditation_signup` → 5 · `audio_download` → 3 · `workshop_enquiry` → 50 · default → 0 |
| `CJS – Order id` | Custom JS | `booking_uid` → else `transaction_id` → else `undefined` (Ads de-duplicates on it) |
| `CJS – items` | Custom JS | `[{item_id: offer_id, item_name: offer_id, price: Number(value), quantity: 1}]` for GA4 ecommerce events |
| `Const – GA4 ID`, `Const – Ads ID`, `Const – ADS_LABEL_*` | Constant | placeholders above |
| `GA4 – Event settings` | Google tag: Event Settings | `page_type` = `{{DLV – page_type}}`, `currency` = `{{DLV – currency}}` — attached to every GA4 event tag |

## 3. Event → trigger → GA4 → Google Ads

Every trigger is a **Custom Event** trigger on the exact event name (no click or URL triggers; the site owns the data-attributes). GA4 event names equal the dataLayer names.

| `05` event | GTM trigger | GA4 event tag (params sent) | GA4 key event | Google Ads conversion tag (value · order id) |
| --- | --- | --- | --- | --- |
| `cta_click` | `CE – cta_click` | `cta_click` (`cta_id`, `cta_location`, `offer_id`) | no | — |
| `booking_start` | `CE – booking_start` | `booking_start` (`offer_id`, `provider`) | no | — |
| `booking_complete` | `CE – booking_complete` (GA4) · `CE – booking_complete – discovery` = event equals `booking_complete` AND `offer_id` equals `discovery-call` · `CE – booking_complete – paid` = event equals `booking_complete` AND `offer_id` matches `^(intro-session\|standard-session)$` | `booking_complete` (`offer_id`, `value`, `currency`, `booking_uid`) | **yes** | **Book – Discovery call** on the discovery trigger · **Book – Paid session** on the paid trigger (value `CJS – Ads booking value`, currency `DLV – currency`, order id `CJS – Order id`) |
| `begin_checkout` | `CE – begin_checkout` | `begin_checkout` (`offer_id`, `value`, `currency`, `provider`, `items`) | no | — |
| `purchase` | `CE – purchase` | `purchase` (`offer_id`, `value`, `currency`, `transaction_id`, `items`) | **yes** | **Purchase – Programme / Membership** (value `DLV – value`, currency `DLV – currency`, order id `CJS – Order id`) |
| `generate_lead` | `CE – generate_lead` (GA4) · `CE – generate_lead – meditation` (`form_id` equals `meditation_signup`) · `– audio` (`audio_download`) · `– workshop` (`workshop_enquiry`) | `generate_lead` (`form_id`, `lead_market`, `value` = `LT – Lead value`, `currency` = `USD`) | **yes** | **Lead – Free meditation** (5) · **Lead – Audio download** (3) · **Lead – Workshop enquiry** (50); currency USD. `contact` leads: GA4 only |
| `audio_download` | `CE – audio_download` | `audio_download` (`file_name`) | no | — |
| `faq_open` | `CE – faq_open` | `faq_open` (`faq_id`) | no | — |
| `contact_click` | `CE – contact_click` | `contact_click` (`method`) | no | — |
| `currency_change` | `CE – currency_change` | `currency_change` (`from`, `to`) | no | — |
| `consent_update` | `CE – consent_update` | `consent_update` (`analytics`, `marketing`) | no | — |
| page views | `Initialization – All Pages` + `CE – consent_update – analytics` (once per page, §1) | `GA4 – Google tag` (enhanced measurement on, incl. `file_download`) | — | `Ads – Conversion Linker` on the same trigger |

De-duplication: the site dedupes thank-you events in `sessionStorage` (`05` §2); Ads de-duplicates again on order id. Do not add "Once per page" tag firing as a substitute — it would not stop a reload.

## 4. Google Ads conversion actions

Source for all: **Website, Google Ads tag via GTM** (not imported from GA4 — importing GA4 key events as well would double count). Attribution: data-driven. View-through window: 1 day (search only, no effect).

| Conversion action (exact `05` name) | Category | Goal | Value | Count | Click-through window |
| --- | --- | --- | --- | --- | --- |
| Book – Discovery call | Book appointment | **Primary** | 40 USD / 30 GBP (fixed, via `CJS – Ads booking value`) | One (per click) | 30 days |
| Book – Paid session | Book appointment | **Primary** | Price from the event: $45/£35 intro, $85/£65 standard | One | 30 days |
| Purchase – Programme / Membership | Purchase | **Primary** | Price from the event: $450/£350 programme; membership = first month $25/£20 | **Every** | 90 days |
| Lead – Free meditation | Sign-up | Secondary | 5 USD | One | 30 days |
| Lead – Audio download | Submit lead form | Secondary | 3 USD | One | 30 days |
| Lead – Workshop enquiry | Submit lead form | Secondary | 50 USD | One | 60 days |

Why: the 4% objective (`01` O1) counts discovery-call and intro bookings, so both booking actions are primary and the dashboard's click→booking rate = (Book – Discovery call + Book – Paid session) ÷ clicks. Purchases count every time because one client can buy a programme and a membership. Programme purchases usually follow an intro and a session, hence the 90-day window. Lead values are small so the bidder never prefers a lead over a booking. Values are starting assumptions (`05` §2); revisit at month 3: set the discovery-call value to (actual discovery → paid rate) × $280 client value.

Enhanced conversions: **off** at launch (thank-you pages hold no email; turning it on would need hashing user data on the page — revisit with the legal review). Offline conversion import of later paid sessions via `GCLID` in Brevo: year 2.

## 5. GA4 property settings

| Setting | Value |
| --- | --- |
| Key events | `booking_complete`, `purchase`, `generate_lead` |
| Event-scoped custom dimensions | `page_type`, `cta_id`, `cta_location`, `offer_id`, `provider`, `form_id`, `lead_market`, `faq_id`, `method`, `file_name`, `from`, `to`, `analytics`, `marketing` (14; `booking_uid` / `transaction_id` not registered — high cardinality) |
| Data retention | 14 months |
| Google signals / ads personalisation | **Off** / **off for all regions** (policy notes §1) |
| Unwanted referrals | `cal.com`, `app.cal.com`, `paypal.com`, `www.paypal.com`, `razorpay.com`, `tally.so` — keeps the original source on thank-you pages |
| Internal traffic | define the healer's and team's IPs; filter "Internal" active |
| Links | Google Ads link on (for reporting only, no GA4 conversion import, no audience sharing); Search Console link on |
| Reporting currency | USD (GBP values converted by GA4) |

## 6. QA script (GTM Preview + Tag Assistant, before launch)

1. Fresh UK session (GB VPN), no choice made: no `_ga` or `_gcl_*` cookies, and no `collect`, `googleads` or `doubleclick` requests (basic mode). Reject all: still none. Accept all: `consent_update` fires with `analytics:true, marketing:true`, the GA4 page view fires once, cookies are set, hits carry `gcs=G111`.
2. US session: defaults granted; `_ga` and `_gcl_aw` (with `?gclid=TEST`) cookies set on load and the banner still shows. Reject all: further tags stop firing.
3. Click a hero CTA → `cta_click` with `cta_id` from CTA_IDS and `cta_location=hero`.
4. Open `/thank-you/booking/?offer=discovery-call&uid=test1` → GA4 `booking_complete` + Ads **Book – Discovery call** (value 40, currency USD, order id `test1`). Reload → nothing fires (site dedupe). Repeat with `offer=intro-session` → **Book – Paid session** only.
5. `/thank-you/purchase/?offer=programme-calm-sleep&tx=T1` → `purchase` + **Purchase – Programme / Membership**, value 450.
6. Submit each lead form with JS on and off → `/thank-you/…/?ok=1` → `generate_lead` with the right `form_id`, `lead_market`; matching Ads lead tag fires (none for `contact`).
7. Currency switch, FAQ open, WhatsApp click, audio link → the four custom events with their params.
8. GA4 DebugView shows all 11 events; Ads → Conversions shows each action "Recording" within 24 h of a real test.

## 7. Gaps found in `05` (not invented around — routed via the PM)

1. `generate_lead` carries no `value`/`currency`; GTM supplies them from `LT – Lead value` (USD). No site change needed.
2. `05` does not say whether `booking_complete` for `discovery-call` sends `value` 40/30 or 0. GTM forces 40/30 for Ads either way; GA4 records whatever the site sends. Web developer: please send 40/30 so GA4 and Ads agree.
3. "Purchase – Programme / Membership" is read as **one** conversion action (one bold name in `05`); programme vs membership is split in GA4 by `offer_id`. PM to confirm.
4. Clarity: `05` says gated by consent and flag but not who loads it. This plan assumes the **site** loads it and GTM has no Clarity tag.
5. Revenue, renewals and member counts never reach the site. The KPI dashboard reads them from a Google Sheet (`kpi-dashboard.md` §2) — CRM specialist to decide whether Make.com appends PayPal/Cal.com payments to it or the healer enters them weekly.
