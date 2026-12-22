# Automation map: Cal.com, PayPal, Make.com, Brevo

Owner: crm-automation-specialist (WP5). Stack per `docs/02` §2: Brevo Free, Cal.com Free, PayPal Business (India), Make.com Free (1,000 ops/month), Tally Free. Attribute, list and offer names: `brevo-setup.md` §2–4 and `docs/05` §6. Email copy ids (MR1, AN3 …) point to `../email/*.md`.

## 1. Map: trigger → action → tool

| # | Trigger | Tool that sees it | Action | Writes | Email / message |
| --- | --- | --- | --- | --- | --- |
| T1 | `meditation_signup` form | site → Brevo API | Contact upserted to `meditation-registrants`; DOI if ticked | `FIRSTNAME`, `COUNTRY`, `TIMEZONE`, `EVENT_ID`, `LEAD_SOURCE`, `LAST_FORM`, `MARKET`, UTMs | A1: MR1 now; campaigns MR2 (T-24 h), MR3 (T-1 h), MR4 / MR5 (T+2 h); WhatsApp W2 if opted in |
| T2 | `audio_download` form | site → Brevo API | Contact upserted to `audio-downloaders` | as T1 | A2: AN0 now, AN1–AN5 over 14 days (marketing) |
| T3 | `contact` form | site → Brevo API | Contact upserted to `contact-enquiries`; healer notified (`LEAD_NOTIFY_EMAIL`) | as T1 + `LAST_FORM` | A10: CE1 now; healer replies within 1 working day |
| T4 | `workshop_enquiry` form | site → Brevo API | Contact upserted to `workshop-leads`; healer notified | + `ORGANISATION`, `TEAM_SIZE` | A10: WS1 now; deal created by hand; WS2–WS5 by deal stage |
| T5 | DOI link clicked | Brevo | Added to `newsletter` | `MARKETING_OPTIN = true` | — |
| T6 | Discovery call booked | Cal.com `BOOKING_CREATED` → Make M1 | Upsert; stage up; Brevo event `discovery_booked` | `STAGE = discovery_booked`, `OFFER_LAST`, `TRACK_INTEREST`, `REFERRED_BY`, `LAST_BOOKING_TS` | A3: BK1 now; Cal.com workflow BK3 at T-24 h |
| T7 | Intro or standard session paid | Cal.com `BOOKING_PAID` → Make M1 | Upsert; stage up; add to `clients`; event `paid_booked` | `STAGE = intro_booked` (if rank < 4), `OFFER_LAST` | A3: BK2 (intake link) now; BK3 at T-24 h |
| T8 | Booking cancelled | Cal.com `BOOKING_CANCELLED` → Make M1 | Stage back to `lead` if it was `discovery_booked` / `intro_booked` | `STAGE` | Cal.com's own cancellation email (no Brevo email) |
| T9 | Host marks no-show | Cal.com `BOOKING_NO_SHOW_UPDATED` → Make M1 | Event `no_show` | — | A4: BK4 |
| T10 | Discovery call ended | Cal.com `MEETING_ENDED` → Make M1 | Event `discovery_completed` | — | A5: PD1 (+2 h), PD2 (day 4), PD3 (day 10) |
| T11 | Paid session ended | Cal.com `MEETING_ENDED` → Make M1 | Stage up to `client`; assign `REFERRER_CODE`; referral check; event `session_completed` | `STAGE`, `REFERRER_CODE`, `REFERRAL_QUALIFIED` | A6 (intro only): PI1–PI4 |
| T12 | Programme paid | PayPal `PAYMENT.CAPTURE.COMPLETED` → Make M2 | Stage up; add to `clients`; referral check; event `programme_purchased` | `STAGE = programme`, `OFFER_LAST = programme-<track>`, `TRACK_INTEREST` | A7: PO1, PO2 (day 21), PO3 (day 42) |
| T13 | Membership started | PayPal `BILLING.SUBSCRIPTION.ACTIVATED` → Make M2 | Add to `members`; referral check | `STAGE = member`, `OFFER_LAST = membership`, `MEMBER_SINCE` | A8: MB1–MB4 |
| T14 | Membership cancelled / suspended / expired | PayPal `BILLING.SUBSCRIPTION.CANCELLED` / `.SUSPENDED` / `.EXPIRED` → Make M2 | Remove from `members`; event `membership_ended` | `STAGE = lapsed` | A9: WB1, WB2 (day 7), WB3 (day 30) |
| T15 | Client quiet 90 days | Brevo segment `S-client-lapse-90` (monthly sweep) | Healer sets `STAGE = lapsed` | `STAGE` | WB-C1 (marketing, monthly campaign) |
| T16 | No opens 90 days | Brevo segment `S-sunset` | Monthly campaign | later `MARKETING_OPTIN = false` | WB-L1 |
| T17 | Unsubscribe | Brevo | A0 sets `MARKETING_OPTIN = false` | `MARKETING_OPTIN` | — |
| T18 | Monthly member update | Healer (calendar) | Campaign to list `members` | — | MB-M (transactional service email) |
| T19 | Referral reaches 2 | Google Sheet ledger (Make writes rows) | Healer issues reward | `REFERRAL_CREDITS` | Referral reward email in `../referral/programme.md` §6 |

## 2. Brevo automations (Brevo → Automations → Create → Custom workflow)

Brevo Free allows automations for up to 2,000 contacts/day, enough for launch. Custom-event entry points use events Make sends to `POST https://api.brevo.com/v3/events` (body `{"event_name": "...", "identifiers": {"email_id": "<email>"}, "event_properties": {...}}`). If that entry point is not available on the account, use Brevo's legacy track-event endpoint (`https://in-automate.brevo.com/api/v2/trackEvent`, header `ma-key`) — same event names.

| Id | Entry point | Steps | Exit / goal |
| --- | --- | --- | --- |
| A0 | Contact attribute updated / unsubscribed from any email | If `STAGE` empty → set `lead`. If unsubscribed → set `MARKETING_OPTIN` false | — |
| A1 | Contact added to list `meditation-registrants` | Send MR1 (transactional). Reminders and follow-ups are **campaigns** per event (`brevo-setup.md` §11) because the date changes monthly | — |
| A2 | Contact added to list `audio-downloaders` | AN0 now → wait 1 day → if `MARKETING_OPTIN` true AND `STAGE` is `lead` → AN1 → wait 2 d → AN2 → wait 3 d → AN3 → wait 4 d → AN4 → wait 4 d → AN5. Check the same condition before each email | Exit when `STAGE` ≠ `lead` (booked) or unsubscribed. Re-entry: no |
| A3 | Event `discovery_booked` / `paid_booked` | Send BK1 / BK2 | — |
| A4 | Event `no_show` | Send BK4 | Exit if a new `discovery_booked` / `paid_booked` event arrives |
| A5 | Event `discovery_completed` | Wait 2 h → PD1 → wait 4 d → if `MARKETING_OPTIN` true AND `STAGE` in (`client`, `discovery_booked`) → PD2 → wait 6 d → same check → PD3 | Exit when `STAGE` is `intro_booked` or higher than `client`, or event `programme_purchased` |
| A6 | Event `session_completed` with `offer = intro-session` | Wait 2 h → PI1 → wait 1 d → if `MARKETING_OPTIN` true → PI2 → wait 3 d → PI3 → wait 4 d → PI4 | Exit on event `programme_purchased` or `STAGE` = `member` |
| A7 | Event `programme_purchased` | PO1 now → wait 21 d → PO2 → wait 21 d → PO3 | Exit if `STAGE` = `lapsed` (refund) |
| A8 | Contact added to list `members` | MB1 now → wait 3 d → MB2 → wait 7 d → if `MARKETING_OPTIN` true → MB3 → wait 15 d → if `MARKETING_OPTIN` true → MB4 | Exit if removed from `members` |
| A9 | Event `membership_ended` | WB1 now → wait 7 d → if `MARKETING_OPTIN` true → WB2 → wait 23 d → same → WB3 | Exit if added to `members` again |
| A10 | Added to `contact-enquiries` / `workshop-leads` | Send CE1 / WS1 | — |

## 3. Cal.com setup (one time)

1. **Event types** (Cal.com → Event types). Slugs map to offer ids; Make reads the slug.

| Event type | Slug | Length | Price | Visible | Webhook triggers |
| --- | --- | --- | --- | --- | --- |
| Free discovery call | `discovery-call` | 15 min | free | yes | `BOOKING_CREATED`, `BOOKING_CANCELLED`, `MEETING_ENDED`, `BOOKING_NO_SHOW_UPDATED` |
| Intro session | `intro-session` | 30 min | $45 (PayPal app; GBP clients see the site price £35, see note) | yes | `BOOKING_PAID`, `BOOKING_CANCELLED`, `MEETING_ENDED`, `BOOKING_NO_SHOW_UPDATED` |
| Standard session | `standard-session` | 60 min | $85 | yes | same as intro |
| Programme session | `programme-session` | 60 min | none (paid via PayPal programme button) | hidden; link sent in PO1 | **none** (saves Make operations) |
| Member group healing | — | — | — | — | not in Cal.com; Meet link sent by email |
| Referral thank-you session | `thank-you-session` | 60 min | none | hidden; link sent only to reward earners | none |

Note: Cal.com takes one currency per event type. If UK clients should pay £35/£65, create `intro-session-gbp` and `standard-session-gbp` event types (same webhooks) and have `site/src/config/commerce.ts` point GBP visitors to them — hand-off to web-developer. Make maps `*-gbp` slugs to the same offer id.

2. **Booking questions** on discovery, intro, standard (and `early_start` also on programme-session) (Event type → Advanced → Booking questions). Identifiers are exact; Make maps them.

| Identifier | Label | Type | Required | Maps to |
| --- | --- | --- | --- | --- |
| `track_interest` | What would you most like support with? | Select: Calm and sleep / Relationships and forgiveness / Clarity and direction / Meditation and spiritual practice / Not sure yet | yes | `TRACK_INTEREST` (`calm-sleep`, `relationships`, `clarity`, `meditation`, blank) |
| `referral_code` | Referral code or the name of the person who referred you (optional). If you add one, we'll let them know only that a referral has qualified, never any details about you or your sessions. | Short text | no | `REFERRED_BY` |
| `email_optin` | Email me occasional calm practices, meditation dates and session news (unsubscribe any time) | Checkbox, unticked | no | Brevo DOI → `MARKETING_OPTIN` |
| `medical_ack` | I understand pranic healing supports, and does not replace, care from my doctor | Checkbox | yes (paid types) | stored in Cal.com only |
| `early_start` | I ask for my session to take place within the 14-day cancellation period and understand I lose the right to cancel once it has been delivered. | Checkbox, unticked | yes (`intro-session`, `standard-session`, `programme-session`, `*-gbp`) | stored in Cal.com only (compliance H-4; legal reviewer may replace it if the leisure-services exemption applies) |

2b. **Intake form**: the Cal.com confirmation for paid event types links to the Tally intake form specified in `intake-form.md` (health consent, disclaimer and US-disclosure acknowledgements). Tally is **not** connected to Make or Brevo; no intake data enters this automation map.
3. **Confirmation**: Event type → Advanced → "Redirect on booking" → `https://{{DOMAIN}}/thank-you/booking/?offer=<offer-id>` (the site fires `booking_complete`; `docs/05` §2).
4. **Reminders (BK3)**: Cal.com → Workflows → "Before event starts, 24 hours, send email to attendee", copy from `../email/post-discovery.md` BK3. Cal.com renders `{EVENT_TIME}` in the attendee's own time zone. If Workflows are not on the free plan for the account, the Google Calendar invite's own reminder covers it; note this in the weekly check.
5. **Webhook**: Settings → Developer → Webhooks → New → Subscriber URL = Make M1 webhook URL; payload format default; set it **per event type** (Event type → Webhooks) with the triggers in the table above, not account-wide, so programme sessions do not consume operations.

## 4. PayPal setup (one time)

1. Programme buttons (PayPal → Pay & Get Paid → PayPal buttons): one button per track, item name = offer id (`programme-calm-sleep`, `programme-relationships`, `programme-clarity`, `programme-meditation`), price $450 (and a GBP button at £350). Return URL `https://{{DOMAIN}}/thank-you/purchase/?offer=<offer-id>`.
2. Membership: PayPal Subscriptions → Product `membership` → Plans `membership-usd` ($25/month) and `membership-gbp` (£20/month). Return URL `https://{{DOMAIN}}/thank-you/purchase/?offer=membership`.
3. Developer dashboard (developer.paypal.com) → Apps & Credentials → Create app `crm-make` → Webhooks → Add webhook → URL = Make M2 webhook URL → events: `PAYMENT.CAPTURE.COMPLETED`, `BILLING.SUBSCRIPTION.ACTIVATED`, `BILLING.SUBSCRIPTION.CANCELLED`, `BILLING.SUBSCRIPTION.SUSPENDED`, `BILLING.SUBSCRIPTION.EXPIRED`. Do **not** subscribe to `PAYMENT.SALE.COMPLETED` (monthly renewals) — it would use ~1 op per member per month for nothing.
4. **14-day early-start request (compliance H-4):** PayPal buttons cannot carry a required checkbox, so the same wording must sit, unticked and required, directly above each programme and membership PayPal button on the site: "I ask for my session to take place within the 14-day cancellation period and understand I lose the right to cancel once it has been delivered." Hand-off to web-developer (button stays disabled until ticked). Programme sessions also ask it via the `early_start` question on `programme-session`.
5. Test everything in the PayPal **sandbox** first; confirm in Make's history which fields the capture event carries for button payments (step M2-3 handles the case where the item name is missing).

## 5. Make.com scenarios (step by step)

Create a free Make account → Connections: **Brevo** (API key from Brevo → SMTP & API → API keys, name it `make`), **Google Sheets** (Workspace account), **HTTP OAuth2** for the PayPal `crm-make` app. Type the numeric IDs of lists `clients`, `members` and `newsletter` straight into the Brevo modules.

Operation counting: every module that runs = 1 op; the trigger counts; filters and routers are free.

### M1 · Cal.com → Brevo (one scenario, one webhook)

| Step | Module | Settings | Ops |
| --- | --- | --- | --- |
| 1 | Webhooks › Custom webhook | Name `calcom`; copy URL into Cal.com (§3.5); "Redetermine data structure" with a test booking | 1 |
| 2 | Router (free) with 5 routes, filters on `triggerEvent` and `payload.eventType.slug` (strip `-gbp`) | — | 0 |
| **Route A** | filter: `BOOKING_CREATED` and slug = `discovery-call`, or `BOOKING_PAID` and slug in (`intro-session`, `standard-session`) | | |
| A1 | Brevo › Get a contact (email = `payload.attendees[1].email`) | Error handler on 404: **Resume** with empty output (= new contact) | 1 |
| A2 | Brevo › Create or update a contact | `FIRSTNAME` = attendee first name; `TIMEZONE` = attendee time zone; `OFFER_LAST` = offer id; `TRACK_INTEREST` = mapped `responses.track_interest`; `REFERRED_BY` = `responses.referral_code` (only if A1 had none); `LAST_BOOKING_TS` = `payload.startTime`; `STAGE` = `discovery_booked` (discovery) or `intro_booked` (paid) **only if** A1's `STAGE` rank is lower (formula: `if(contains("client;programme;member"; A1.STAGE); A1.STAGE; <new>)`); `LEAD_SOURCE` only if A1 was empty: `referral` if a code was given, else `booking`; list IDs: add `clients` on paid route | 1 |
| A3 | Brevo › Make an API call: `POST /v3/events` | `event_name` = `discovery_booked` or `paid_booked`; `event_properties` = `{offer, start_time, meet_url}` | 1 |
| A4 | filter: `responses.email_optin` = true AND A1 `MARKETING_OPTIN` ≠ true → Brevo › Make an API call `POST /v3/contacts/doubleOptinConfirmation` (`templateId` = DOI id, `includeListIds` = [newsletter], `attributes` = `{"MARKETING_OPTIN": true}`, `redirectionUrl` = `https://{{DOMAIN}}/free-meditation/`) | runs for ~30% of bookings | 1 |
| **Route B** | filter: `MEETING_ENDED` and slug = `discovery-call` | | |
| B1 | Brevo › `POST /v3/events` `discovery_completed` | | 1 |
| **Route C** | filter: `MEETING_ENDED` and slug in (`intro-session`, `standard-session`) | | |
| C1 | Brevo › Get a contact | | 1 |
| C2 | Brevo › Update a contact | `STAGE` = `client` unless A1-style rank says `programme`/`member`; `REFERRER_CODE` = if empty: upper(first 8 letters of first name) + last 4 digits of the Brevo contact id; `REFERRAL_QUALIFIED` = true if `REFERRED_BY` not empty | 1 |
| C3 | Brevo › `POST /v3/events` `session_completed` (`offer` property) | | 1 |
| C4 | filter: `REFERRED_BY` not empty AND C1 `REFERRAL_QUALIFIED` ≠ true → Google Sheets › Add a row to `Referral ledger` (date, referee email, `REFERRED_BY`, offer, "session held") | rare | 1 |
| **Route D** | filter: `BOOKING_CANCELLED` | | |
| D1 | Brevo › Get a contact | | 1 |
| D2 | filter: `STAGE` in (`discovery_booked`, `intro_booked`) → Brevo › Update contact `STAGE` = `lead` | | 1 |
| **Route E** | filter: `BOOKING_NO_SHOW_UPDATED` and `noShow` = true | | |
| E1 | Brevo › `POST /v3/events` `no_show` | | 1 |

Scheduling: Immediately as data arrives. Error handling: on any Brevo 5xx add **Break** (auto-retry 3 times, 15-minute interval); failed runs show in History for the weekly check.

### M2 · PayPal → Brevo

| Step | Module | Settings | Ops |
| --- | --- | --- | --- |
| 1 | Webhooks › Custom webhook `paypal` (URL into PayPal app §4.3) | | 1 |
| 2 | Router | | 0 |
| **Route P (programme)** | filter: `event_type` = `PAYMENT.CAPTURE.COMPLETED` | | |
| P1 | HTTP › Make a request `GET https://api-m.paypal.com/v2/checkout/orders/{resource.supplementary_data.related_ids.order_id}` (OAuth2 connection to the `crm-make` app) to read item name and payer email | | 1 |
| P2 | filter: item name starts with `programme-` (Cal.com session captures stop here) | | 0 |
| P3 | Brevo › Get a contact (payer email; 404 → Resume) | | 1 |
| P4 | Brevo › Create or update a contact: `STAGE` = `programme` unless current is `member`; `OFFER_LAST` = item name; `TRACK_INTEREST` = item name without `programme-`; `LEAD_SOURCE` = `purchase` if new; `REFERRAL_QUALIFIED` = true if `REFERRED_BY` not empty; add list `clients` | | 1 |
| P5 | Brevo › `POST /v3/events` `programme_purchased` (`track` property) | | 1 |
| P6 | filter: `REFERRED_BY` not empty AND P3 `REFERRAL_QUALIFIED` ≠ true → Google Sheets › Add row (referral ledger, "programme bought") | rare | 1 |
| **Route S (membership on)** | filter: `BILLING.SUBSCRIPTION.ACTIVATED` | | |
| S1 | Brevo › Get a contact (`resource.subscriber.email_address`; 404 → Resume) | | 1 |
| S2 | Brevo › Create or update: `STAGE` = `member`; `OFFER_LAST` = `membership`; `MEMBER_SINCE` = today; `LEAD_SOURCE` = `purchase` if new; `REFERRAL_QUALIFIED` as P4; add lists `members`, `clients` (list add starts A8) | | 1 |
| S3 | filter: referral as P6 → Google Sheets › Add row | rare | 1 |
| **Route X (membership off)** | filter: `BILLING.SUBSCRIPTION.CANCELLED`, `.SUSPENDED` or `.EXPIRED` | | |
| X1 | Brevo › Update a contact (subscriber email): `STAGE` = `lapsed`; remove from list `members` | | 1 |
| X2 | Brevo › `POST /v3/events` `membership_ended` (`reason` = event type) | | 1 |

### M3 · Fallback with zero operations

If Make is down or over quota: export Cal.com bookings (Bookings → Export) and PayPal activity (Activity → Download) weekly, update `STAGE` / `OFFER_LAST` with Brevo → Contacts → Import (CSV, "update existing"). This is task 4 of the weekly routine.

## 6. Operations estimate (base case, month 12 volumes from the plan: ~17 new paying clients/month)

| Flow | Runs / month | Ops per run | Ops / month |
| --- | --- | --- | --- |
| M1-A discovery booked | 40 | 4.3 (trigger, get, upsert, event; DOI on 30%) | 172 |
| M1-A paid session booked (intro + standard, first-time and repeat) | 35 | 4.3 | 151 |
| M1-B discovery ended | 38 | 2 | 76 |
| M1-C paid session ended | 33 | 4.2 | 139 |
| M1-D cancellations | 10 | 3 | 30 |
| M1-E no-shows | 5 | 2 | 10 |
| M2-P captures (8 programmes full path; ~35 Cal.com session captures stop after P1) | 43 | 5.3 programme / 2 session | 42 + 70 = 112 |
| M2-S memberships started | 10 | 3.2 | 32 |
| M2-X memberships ended | 4 | 3 | 12 |
| **Total** | | | **≈ 734 / 1,000** |

Headroom ~27%. Watch "Operations used" in the weekly routine. If a month passes 850: first remove Route B (send PD1 by hand from Brevo, saves ~76), then upgrade to Make Core (about $9–11/month, 10,000 ops), within the $150 cap. Programme sessions, member sessions and subscription renewals deliberately send no webhooks.
