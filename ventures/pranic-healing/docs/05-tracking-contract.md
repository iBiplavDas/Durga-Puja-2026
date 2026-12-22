# 05 · Tracking and lead contract

Fixed names shared by web-developer (emits), paid-growth-analyst (GTM, GA4, Ads), and crm-automation-specialist (Brevo). Change only through a PM-approved edit to this file.

## 1. Consent (Consent Mode v2)

| Item | Decision |
| --- | --- |
| Load order | Inline `gtag('consent','default',…)` **before** the GTM snippet on every page |
| Defaults | `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` = `denied` for regions GB, EEA (all 30), CH; `granted` elsewhere. `functionality_storage`, `security_storage` = `granted`. `wait_for_update: 500` |
| Banner | Shown to every visitor on first visit. Buttons **Accept all** / **Reject all** / **Settings** with equal prominence. Categories: Necessary (always), Analytics (`analytics_storage`), Marketing (`ad_storage`, `ad_user_data`, `ad_personalization`) |
| Storage | `localStorage.ph_consent = {"v":1,"analytics":bool,"marketing":bool,"ts":ISO}`; re-ask after 12 months or on version bump |
| Re-open | Footer link "Cookie settings" (`data-consent-open`) |
| Update | `gtag('consent','update',…)` then push `consent_update` |
| Gated scripts | Clarity only if analytics granted and `FEATURES.clarity`; Meta Pixel only if marketing granted and `FEATURES.metaPixel`. Cal.com embed loads on user interaction (functional, booking requested) |

## 2. dataLayer events (site emits exactly these)

All pushes go through one helper `track(event, params)` in `site/src/lib/analytics.ts`. Names are snake_case. Every event also carries `page_type` (page id or `blog_post`/`programme`) and `currency` (`USD`|`GBP`).

| Event | Fires when | Required params | GA4 | Google Ads | Meta (later) |
| --- | --- | --- | --- | --- | --- |
| `cta_click` | Any element with `data-cta-id` clicked | `cta_id` (CTA_IDS), `cta_location` (`hero`\|`block`\|`header`\|`footer`\|`sticky`), `offer_id?` | custom event | — | — |
| `booking_start` | Cal.com embed opened or booking link clicked | `offer_id`, `provider` (`cal`) | custom | — | `InitiateCheckout` (paid) |
| `booking_complete` | `/thank-you/booking/` loads with `offer` param; deduped by `uid` (or `offer+minute`) in `sessionStorage` | `offer_id`, `value`, `currency`, `booking_uid?` | custom, mark as key event | **Book – Discovery call** (offer `discovery-call`, value 40 USD / 30 GBP) · **Book – Paid session** (intro/standard, value = price) — both primary | `Schedule` |
| `begin_checkout` | PayPal/Razorpay link for programme or membership clicked | `offer_id`, `value`, `currency`, `provider` | recommended event | — | `InitiateCheckout` |
| `purchase` | `/thank-you/purchase/` loads with `offer` param; deduped by `tx`/`subscription_id` or `offer+minute` | `offer_id`, `value`, `currency`, `transaction_id` | recommended event, key event | **Purchase – Programme / Membership** primary, value = price (membership = first month) | `Purchase` |
| `generate_lead` | Thank-you page loads with `ok=1` (set by the lead API redirect) | `form_id` (FORM_IDS), `lead_market` (`us`\|`uk`\|`other`) | recommended event, key event | **Lead – Free meditation** (value 5), **Lead – Audio download** (value 3), **Lead – Workshop enquiry** (value 50) — all secondary | `Lead` |
| `audio_download` | Guided-audio link clicked on `/thank-you/download/` | `file_name` | custom | — | — |
| `faq_open` | FAQ item expanded | `faq_id` | custom | — | — |
| `contact_click` | WhatsApp / email / phone link clicked | `method` (`whatsapp`\|`email`) | custom | — | `Contact` |
| `currency_change` | Visitor switches currency | `from`, `to` | custom | — | — |
| `consent_update` | Consent saved | `analytics` bool, `marketing` bool | custom | — | — |

Conversion values are starting assumptions (client value ≈ $280 per plan); paid-growth-analyst may tune them in `marketing/paid/` without changing names. GA4 page views come from GTM's GA4 config tag (enhanced measurement on, its `file_download` left on).

Required data-attributes (web-developer adds; paid-growth builds triggers on events, not on these): `data-cta-id`, `data-cta-location`, `data-offer-id`, `data-faq-id`, `data-consent-open`.

## 3. Currency and market

Selection order: `?cur=usd|gbp` URL param → `localStorage.ph_currency` → time zone heuristic (`Europe/London`, `Europe/Dublin`, `Europe/Belfast` → GBP; else USD). Prices are rendered for both currencies server-side and toggled client-side (no layout shift). UK ads use final URLs with `?cur=gbp`; US ads `?cur=usd`. `lead_market` = `uk` if GBP, `us` if USD and time zone starts `America/`, else `other`.

## 4. Attribution capture

On landing, store first-touch `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `landing_page`, `referrer` in `sessionStorage.ph_attr`. Store `gclid` only if marketing consent is granted. Lead forms send these as hidden fields. UTM convention for non-ad links: `utm_source` ∈ {`whatsapp`,`facebook`,`instagram`,`youtube`,`temple`,`linkedin`,`email`,`referral`,`marketplace`}, `utm_medium` ∈ {`social`,`community`,`email`,`referral`,`cpc`}, `utm_campaign` = `<yyyy-mm>-<slug>`.

## 5. Lead API — `POST /api/lead`

File `site/functions/api/lead.ts` (Cloudflare Pages Function). Accepts `application/json` and `application/x-www-form-urlencoded`.

| Field | Type | Required for | Notes |
| --- | --- | --- | --- |
| `form_id` | FORM_IDS | all | |
| `first_name` | string 1–60 | all | |
| `email` | email | all | lower-cased |
| `country` | ISO 3166-1 alpha-2 | meditation_signup, audio_download | select, prefilled from time zone |
| `timezone` | IANA string | all (hidden, auto) | |
| `whatsapp` | E.164 | optional | only stored if `whatsapp_optin` true |
| `whatsapp_optin` | bool | optional | unticked by default |
| `marketing_optin` | bool | optional | unticked by default; true → Brevo double opt-in |
| `message` | string ≤ 1000 | contact, workshop_enquiry | |
| `organisation`, `team_size` | string ≤ 100, int | workshop_enquiry | |
| `event_id` | string | meditation_signup | next event entry id |
| `utm_*`, `gclid`, `landing_page`, `referrer` | string ≤ 300 | hidden | from §4 |
| `website` | string | honeypot | non-empty → respond success, drop silently |
| `t` | ms timestamp | hidden | < 3 s after render → drop silently |

Responses: JSON → `200 {"ok":true,"redirect":"/thank-you/<page>/?ok=1"}`; `422 {"ok":false,"errors":{field:msg}}`; `502` on Brevo failure (client shows retry). Form-encoded → `303` to the redirect. Redirects: meditation_signup → `/thank-you/meditation/`, audio_download → `/thank-you/download/`, contact and workshop_enquiry → `/thank-you/contact/`.

Server actions: upsert Brevo contact (`POST /v3/contacts`, `updateEnabled: true`) into the form's list; if `marketing_optin`, also send Brevo double opt-in into `BREVO_LIST_NEWSLETTER`; for contact/workshop, send a transactional notification to `LEAD_NOTIFY_EMAIL`. No `BREVO_API_KEY` → log and return success (local/offline builds).

Environment variables (Cloudflare Pages): `BREVO_API_KEY`, `BREVO_LIST_MEDITATION`, `BREVO_LIST_AUDIO`, `BREVO_LIST_CONTACT`, `BREVO_LIST_WORKSHOP`, `BREVO_LIST_NEWSLETTER`, `BREVO_DOI_TEMPLATE_ID`, `BREVO_DOI_REDIRECT_URL`, `LEAD_NOTIFY_EMAIL`, `ALLOWED_ORIGIN`.

## 6. Brevo contact attributes (CRM builds these; lead API writes them)

| Attribute | Type | Source |
| --- | --- | --- |
| `FIRSTNAME` | text | `first_name` |
| `COUNTRY` | text | `country` |
| `TIMEZONE` | text | `timezone` |
| `WHATSAPP` | text (E.164) | `whatsapp` if opted in |
| `WHATSAPP_OPTIN` | boolean | `whatsapp_optin` |
| `MARKETING_OPTIN` | boolean | `marketing_optin` (true only after DOI confirm) |
| `CONSENT_TS` | date | server time |
| `LEAD_SOURCE` | category: meditation_signup, audio_download, contact, workshop_enquiry, booking, purchase, referral, marketplace | first `form_id` (not overwritten) |
| `LAST_FORM` | text | latest `form_id` |
| `MARKET` | category: US, UK, OTHER | from `lead_market` rule |
| `EVENT_ID` | text | `event_id` |
| `UTM_SOURCE` `UTM_MEDIUM` `UTM_CAMPAIGN` | text | first touch |
| `GCLID` | text | if present |
| `LANDING_PAGE` | text | `landing_page` |
| `ORGANISATION` `TEAM_SIZE` | text, number | workshop |
| `STAGE` | category: lead, discovery_booked, intro_booked, client, programme, member, lapsed | set by Make.com from Cal.com/PayPal webhooks (CRM spec) |
| `OFFER_LAST` | text (OFFER_IDS) | Make.com |

Lists: `meditation-registrants`, `audio-downloaders`, `contact-enquiries`, `workshop-leads`, `newsletter` (marketing-consented only), `clients`, `members`. Marketing emails go only to contacts with `MARKETING_OPTIN = true`; event reminders and download delivery are transactional to the registrant.
