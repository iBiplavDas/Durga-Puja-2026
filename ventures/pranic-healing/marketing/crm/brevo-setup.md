# Brevo setup and CRM runbook

Owner: crm-automation-specialist (WP5). Audience: the healer, with no technical background. Follow the steps in order; each one says where to click.
Related files: `automations.md` (what fires when, Make.com, Cal.com, PayPal), `../email/*.md` (copy), `../whatsapp/templates.md`, `../referral/programme.md`.
Contract: every attribute and list name below that also appears in `docs/05-tracking-contract.md` §6 is spelled **exactly** as there. The website's lead handler (`site/functions/api/lead.ts`) writes them. Do not rename them.

## 0. Tools and monthly cost

| Tool | Plan | Job | Cost at launch |
| --- | --- | --- | --- |
| Brevo | Free (unlimited contacts, 300 emails/day, automations, transactional API, Sales CRM deals) | CRM, lists, all email | $0 (Starter about $9/month once you need more than 300 emails on a single day, see §11) |
| Make.com | Free (1,000 operations/month) | Cal.com + PayPal webhooks → Brevo | $0 (Core about $9–11/month if volume grows past the estimate in `automations.md` §6) |
| Cal.com | Free | Bookings, booking questions, webhooks | $0 |
| Tally | Free (EU storage) | Intake form with health consent, disclaimer and US-disclosure acknowledgements; spec in `intake-form.md`. Not connected to Brevo or Make | $0 |
| Google Sheets | Included in Workspace | Referral ledger | $0 |
| WhatsApp Business app | Free | Opt-in reminders and broadcasts | $0 |

## 1. Account and sender (one time, ~20 minutes)

1. Sign up at brevo.com with `hello@{{DOMAIN}}` (the Google Workspace mailbox). Company name `{{BUSINESS_LEGAL_NAME}}`, address `{{BUSINESS_ADDRESS}}`. Brevo prints this address in every email footer, which CAN-SPAM requires.
2. Settings → **Senders, Domains & Dedicated IPs** → Senders → Add sender. Name: `{{HEALER_FIRST_NAME}} at {{PRACTICE_NAME}}`. Email: `hello@{{DOMAIN}}`. Reply-to: the same address (replies go to the healer's inbox).
3. Settings → Time zone: **(GMT+05:30) Kolkata**. All delays and scheduled sends below assume IST.
4. Settings → Contacts → language/date format: `DD-MM-YYYY`.

### 1.1 Authenticate the sending domain (SPF, DKIM, DMARC)

Gmail and Yahoo reject or junk bulk mail from unauthenticated domains. Do this before the first send. DNS is managed in Cloudflare (same account as the website).

1. Brevo → Senders, Domains & Dedicated IPs → **Domains** → Add a domain → `{{DOMAIN}}`. Choose "I'll do it myself". Brevo shows four records. Keep that tab open.
2. Cloudflare → `{{DOMAIN}}` → **DNS → Records** → Add record, one per row Brevo shows. Set Proxy status to **DNS only** (grey cloud) for every CNAME.

| Purpose | Type | Name | Value (copy from Brevo; examples shown) |
| --- | --- | --- | --- |
| Brevo ownership code | TXT | `@` | `brevo-code:xxxxxxxx` |
| DKIM key 1 | CNAME | `brevo1._domainkey` | `b1.{{DOMAIN}}.dkim.brevo.com` |
| DKIM key 2 | CNAME | `brevo2._domainkey` | `b2.{{DOMAIN}}.dkim.brevo.com` |
| SPF (one record only, merges Google + Brevo) | TXT | `@` | `v=spf1 include:_spf.google.com include:spf.brevo.com ~all` |
| DMARC (start in monitor mode) | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:hello@{{DOMAIN}}; adkim=r; aspf=r` |

3. If an SPF record already exists (Google Workspace setup), **edit** it to the merged value above. Two SPF records break both.
4. Google Admin → Apps → Google Workspace → Gmail → **Authenticate email** → generate the Google DKIM key and add it as TXT `google._domainkey`. Click Start authentication.
5. Back in Brevo → Domains → **Authenticate this email domain**. All four checks should turn green within an hour (up to 48 h).
6. Week 4 after launch, if the DMARC reports show only Google and Brevo sending, change DMARC to `p=quarantine`. Put a reminder in the calendar.
7. Test: send a Brevo test email to a Gmail address → open it → ⋮ → **Show original**. SPF, DKIM and DMARC must all read `PASS`.

Brevo adds the one-click `List-Unsubscribe` header to campaigns and marketing automations automatically. Keep spam complaints under 0.3% (Brevo → Statistics) — the sunset rule in §6 protects this.

## 2. Contact attributes

Brevo → Contacts → **Settings → Contact attributes** → Add attribute. Use the exact name, type and category values. Category values are case-sensitive and must match what the lead handler sends.

### 2.1 Contract attributes (written by the lead API; names fixed by `docs/05` §6)

| Attribute | Brevo type | Category values | Written by | Notes |
| --- | --- | --- | --- | --- |
| `FIRSTNAME` | Text | — | lead API, Make | Exists by default |
| `COUNTRY` | Text | — | lead API | ISO code, e.g. `GB`, `US` |
| `TIMEZONE` | Text | — | lead API, Make | IANA, e.g. `America/New_York` |
| `WHATSAPP` | Text | — | lead API | E.164; stored only if `WHATSAPP_OPTIN` is true |
| `WHATSAPP_OPTIN` | Boolean | — | lead API, healer | Healer sets to false on STOP (see `../whatsapp/templates.md`) |
| `MARKETING_OPTIN` | Boolean | — | Brevo double opt-in | True only after the contact clicks the confirmation link (§7) |
| `CONSENT_TS` | Date | — | lead API | Server time of the form submit |
| `LEAD_SOURCE` | Category | `meditation_signup`, `audio_download`, `contact`, `workshop_enquiry`, `booking`, `purchase`, `referral`, `marketplace` | lead API (first form), Make (new contacts from bookings/payments) | First touch, never overwritten |
| `LAST_FORM` | Text | — | lead API | Latest `form_id` |
| `MARKET` | Category | `US`, `UK`, `OTHER` | lead API | Drives $ or £ in emails |
| `EVENT_ID` | Text | — | lead API | Entry id of the meditation registered for |
| `UTM_SOURCE` | Text | — | lead API | First touch |
| `UTM_MEDIUM` | Text | — | lead API | First touch |
| `UTM_CAMPAIGN` | Text | — | lead API | First touch |
| `GCLID` | Text | — | lead API | Only with marketing-cookie consent |
| `LANDING_PAGE` | Text | — | lead API | |
| `ORGANISATION` | Text | — | lead API | Workshop enquiries |
| `TEAM_SIZE` | Number | — | lead API | Workshop enquiries |
| `STAGE` | Category | `lead`, `discovery_booked`, `intro_booked`, `client`, `programme`, `member`, `lapsed` | Make (§4 rules), healer | Pipeline stage |
| `OFFER_LAST` | Text | — | Make | Latest offer id: `discovery-call`, `intro-session`, `standard-session`, `programme-calm-sleep`, `programme-relationships`, `programme-clarity`, `programme-meditation`, `membership`, `workshop` |

> Hand-off check for QA (WP7): the lead handler must set `STAGE = lead` only when creating a new contact (never downgrade an existing client), and must not send `LEAD_SOURCE` on updates. If it cannot tell, it should omit `STAGE`; Brevo automation A0 in `automations.md` sets `lead` for contacts with an empty `STAGE`.

### 2.2 CRM-only attributes (never written by the lead API; allowed extras under WP5 criterion 1)

| Attribute | Brevo type | Values | Written by | Used for |
| --- | --- | --- | --- | --- |
| `TRACK_INTEREST` | Category | `calm-sleep`, `relationships`, `clarity`, `meditation` | Make (Cal.com booking question), healer after the discovery call | Picks the matching 6-week track in post-discovery and post-intro emails |
| `REFERRER_CODE` | Text | e.g. `PRIYA4821` | Make (first paid session held) | The client's own referral code |
| `REFERRED_BY` | Text | a `REFERRER_CODE` | Make (Cal.com booking question) | Who referred this contact |
| `REFERRAL_QUALIFIED` | Boolean | — | Make | True once this referred contact has had a first paid session or bought a programme/membership |
| `REFERRAL_CREDITS` | Number | 0–3 | healer | Free sessions earned in the last 12 months |
| `LAST_BOOKING_TS` | Date | — | Make | Last booking date; drives the 90-day client lapse segment |
| `MEMBER_SINCE` | Date | — | Make | Membership start |
| `LANGUAGE_PREF` | Category | `english`, `hindi`, `other` | healer | Optional; diaspora clients who prefer sessions in `{{LANGUAGES}}` |

Brevo Free has no contact tags. The category attributes above (`STAGE`, `TRACK_INTEREST`, `MARKET`, `LEAD_SOURCE`, `LANGUAGE_PREF`) do the job of tags, and segments (§5) combine them.

## 3. Lists

Brevo → Contacts → **Lists** → Create a list (folder "Website"). Names are exact. After creating each list, note its numeric **ID** and give it to whoever sets the Cloudflare Pages environment variables (`site/README.md`).

| List name | Who is in it | Added by | Env var for the site |
| --- | --- | --- | --- |
| `meditation-registrants` | Registered for a free group meditation | lead API (`meditation_signup`) | `BREVO_LIST_MEDITATION` |
| `audio-downloaders` | Requested the guided audio | lead API (`audio_download`) | `BREVO_LIST_AUDIO` |
| `contact-enquiries` | Sent the contact form | lead API (`contact`) | `BREVO_LIST_CONTACT` |
| `workshop-leads` | Sent a workshop enquiry | lead API (`workshop_enquiry`) | `BREVO_LIST_WORKSHOP` |
| `newsletter` | Confirmed marketing consent (double opt-in) | Brevo DOI confirmation | `BREVO_LIST_NEWSLETTER` |
| `clients` | Has had or bought any paid session or programme | Make | — (Make uses the ID) |
| `members` | Active membership subscription | Make (added on activation, removed on cancel/suspend) | — (Make uses the ID) |

## 4. Pipeline: `STAGE`

One contact, one stage. Stages only move **up** the ladder automatically; the only automatic move down is to `lapsed`. The healer can set any stage by hand.

| Rank | `STAGE` | Means | Set when (automatic) | Leaves when |
| --- | --- | --- | --- | --- |
| 1 | `lead` | Known contact, nothing booked | Form submit (lead API) or automation A0; a cancelled discovery/intro booking returns here | Books |
| 2 | `discovery_booked` | Free 15-min call booked | Cal.com `BOOKING_CREATED` for `discovery-call` (Make M1) | Pays for a session, or cancels (→ `lead`) |
| 3 | `intro_booked` | First paid session booked and paid, not yet held | Cal.com `BOOKING_PAID` for `intro-session` or `standard-session` when rank < 4 | Session held (→ `client`) or cancelled (→ `lead`) |
| 4 | `client` | Has had at least one paid session | Cal.com `MEETING_ENDED` for a paid session | Buys a programme or membership |
| 5 | `programme` | Bought a 6-week programme | PayPal programme payment (Make M2) | Joins membership, or programme ends and they lapse |
| 6 | `member` | Active membership | PayPal `BILLING.SUBSCRIPTION.ACTIVATED` | Subscription cancelled/suspended/expired |
| — | `lapsed` | Former member, or client/programme with no booking for 90 days | PayPal cancel/suspend/expire (Make M2); monthly sweep by the healer for 90-day inactivity (§10) | Books or buys again (moves up to that stage) |

`OFFER_LAST` always holds the most recent offer booked or bought. A member who books a standard session keeps `STAGE = member`; only `OFFER_LAST` changes.

Workshops run in a separate **Deals** pipeline (§9) because the buyer is an organisation, not a person in the client ladder.

## 5. Segments

Brevo → Contacts → **Segments** → Create segment. These are saved filters, not lists, so they stay up to date by themselves.

| Segment | Conditions |
| --- | --- |
| `S-marketable` | `MARKETING_OPTIN` is true AND contact is not blocklisted |
| `S-hot-leads` | `STAGE` is `lead` AND lead score ≥ 10 (see §6 conditions) |
| `S-warm-leads` | `STAGE` is `lead` AND opened any email in the last 30 days AND not in `S-hot-leads` |
| `S-sunset` | `MARKETING_OPTIN` is true AND no opens or clicks in 90 days AND `STAGE` is `lead` |
| `S-booked-not-held` | `STAGE` is `discovery_booked` or `intro_booked` AND `LAST_BOOKING_TS` before 14 days ago (stuck; check by hand) |
| `S-client-lapse-90` | `STAGE` is `client` or `programme` AND `LAST_BOOKING_TS` before 90 days ago |
| `S-uk` / `S-us` | `MARKET` is `UK` / `US` (for time-of-day sends) |
| `S-whatsapp` | `WHATSAPP_OPTIN` is true AND `WHATSAPP` is not empty |
| `S-referral-to-log` | `REFERRAL_QUALIFIED` is true AND `REFERRED_BY` is not empty (cross-check with the ledger weekly) |
| `S-meditation-<yyyy-mm>` | In list `meditation-registrants` AND `EVENT_ID` equals the month's event id (create one per event; used by the reminder campaigns) |

## 6. Lead score

Brevo Free has no numeric scoring field that updates itself, so the score is a points rule the healer reads through the `S-hot-leads` segment. Build `S-hot-leads` as "STAGE is lead" AND any one of the 10-point conditions, OR two of the 5-point conditions.

| Signal | Points | Brevo condition |
| --- | --- | --- |
| Sent the contact form or a workshop enquiry | 10 | `LAST_FORM` is `contact` or `workshop_enquiry` |
| Came by referral | 10 | `LEAD_SOURCE` is `referral` OR `REFERRED_BY` not empty |
| Clicked a booking link in any email in the last 14 days | 10 | Clicked any campaign/automation link in last 14 days, URL contains `/book/` or `/sessions/` |
| Registered for a meditation in the last 45 days | 5 | In `meditation-registrants` AND added in last 45 days |
| Opened 3+ emails in the last 30 days | 5 | Opened count ≥ 3 in last 30 days |
| `MARKET` is `US` or `UK` | 5 | `MARKET` is `US` or `UK` |
| Shared a WhatsApp number | 5 | `WHATSAPP_OPTIN` is true |
| No opens in 60 days | −10 | Excluded from hot/warm automatically |

Hot leads get a personal one-line email or WhatsApp from the healer in the weekly routine (§10). **Sunset rule:** contacts in `S-sunset` get win-back email WB-L1 (`../email/win-back.md`); if they still do not open within 14 days, set `MARKETING_OPTIN` to false (they stay in the CRM for service emails).

## 7. Double opt-in (`MARKETING_OPTIN`)

1. Brevo → Templates → New template → choose **"Double opt-in confirmation"** type. Subject: `Please confirm your email`. Body: one sentence ("Tap below to confirm you'd like occasional emails from {{HEALER_FIRST_NAME}}: calm practices, meditation dates and session news. Unsubscribe any time.") and the button with the `{{ doubleoptin }}` link. Save and activate; note the **template ID** → env var `BREVO_DOI_TEMPLATE_ID`.
2. Redirect after confirming → env var `BREVO_DOI_REDIRECT_URL` = `https://{{DOMAIN}}/free-meditation/` (a real page in `docs/01` §4; no `ok=1`, so no lead conversion fires twice).
3. How `MARKETING_OPTIN` becomes true: the lead handler calls `POST /v3/contacts/doubleOptinConfirmation` with `includeListIds: [newsletter]` and `attributes: { "MARKETING_OPTIN": true }`. Brevo applies those attributes **only when the contact clicks confirm**. Make M1 uses the same call when a client ticks the email box in Cal.com.
4. Unsubscribes: Brevo blocklists the contact for marketing. Automation A0 (in `automations.md`) also sets `MARKETING_OPTIN` to false so every filter stays honest.

## 8. Email conventions (apply to every file in `marketing/email/`)

**Placeholders.** `{{HEALER_FIRST_NAME}}`, `{{PRACTICE_NAME}}`, `{{DOMAIN}}`, `{{BUSINESS_LEGAL_NAME}}`, `{{BUSINESS_ADDRESS}}`, `{{WHATSAPP_NUMBER}}`, `{{AUDIO_TITLE}}`, `{{TWIN_HEARTS_NAME}}`, `{{LANGUAGES}}` are founder facts from `docs/04` §5. Brevo also uses `{{ … }}` for its own merge tags, so **find-and-replace every founder token with the real value before pasting copy into Brevo**. Anything in square brackets, e.g. `[MEET_LINK]` or `[EVENT_TIME_UK]`, is filled per send.

**Brevo merge tags** (keep as written): `{{ contact.FIRSTNAME | default : "there" }}`, `{{ unsubscribe }}`, `{{ update_profile }}`, conditional blocks `{% if contact.MARKET == "UK" %}…{% else %}…{% endif %}`. Test-send each email to a UK and a US test contact before activating.

**Prices.** Typed only at charter values, switched by market: intro `$45` / `£35`; session `$85` / `£65`; 6-week programme `$450` / `£350` (`$75` a session); membership `$25` / `£20` a month; workshop `$500–750` / `£400–600`. For links to pages that show prices, add `{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` after the UTMs so the site opens in pounds.

**UTMs** (`docs/05` §4): `utm_source=email`, `utm_medium=email`, `utm_campaign=<yyyy-mm>-<slug>`; evergreen automations keep their launch month `2027-01`, monthly campaigns use the send month. `utm_content` = email id (e.g. `an5`). Only URLs from `docs/01` §4 are CTAs. Meet links, Cal.com reschedule links, Tally intake links and unsubscribe links are functional links, not CTAs.

**Transactional vs marketing.**
- *Transactional* (sent to the person who asked, whatever `MARKETING_OPTIN` says): registration confirmations, event reminders, audio delivery, booking prep, intake, aftercare, programme and membership service emails, cancellation confirmations, enquiry acknowledgements. They contain no offers. In Brevo, build them as automation emails or as campaigns to the event segment; footer T.
- *Marketing* (anything that offers a paid service): audience filter always includes `MARKETING_OPTIN is true`; footer M with the unsubscribe link.

Footer T (transactional):
```
{{PRACTICE_NAME}} · {{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
You're getting this service email because you registered or booked at {{DOMAIN}}.
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```
Footer M (marketing; CAN-SPAM and UK PECR):
```
You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

**Words.** Wellbeing only: stress, worry, calm, rest, sleep, emotional wellbeing, clarity, relationships, spiritual practice, "support alongside medical care". Never name a condition, never promise a result or a timescale. Write "pranic healing" in lower case; the attribution phrase and the meditation's trademark name only via `{{TWIN_HEARTS_NAME}}` (founder to confirm with IIS).

**Send window.** Marketing sends at 14:30 IST (09:00 UK, 04:00 ET) for `S-uk`, and 19:30 IST (09:00 ET winter, 06:00 PT) for `S-us`, or simply 18:30 IST for both if you prefer one send. Automations: set "send between 08:00 and 21:00 contact time zone" where Brevo offers it.

## 9. Workshop deals pipeline (Brevo Sales CRM)

Brevo → **CRM → Deals** → Pipeline settings → rename the default pipeline `Workshops` with stages:
`Enquiry` → `Call booked` → `Proposal sent` → `Invoiced (PayPal)` → `Delivered` → `Won – follow-up` | `Lost`.
Create a deal for each `workshop-leads` contact within 1 working day: name `<ORGANISATION> – workshop`, amount = quoted fee in the client's currency ($500–750 / £400–600), link the contact. Move the stage by hand; send the matching template from `../email/workshop-follow-up.md`.

## 10. Weekly CRM routine for the healer (≤ 30 minutes, Monday 10:00 IST)

| # | Task | Where | Minutes |
| --- | --- | --- | --- |
| 1 | Open `S-hot-leads`. Send each new name a two-line personal note (email reply or WhatsApp if `WHATSAPP_OPTIN` is true) inviting a free discovery call. | Brevo segment | 8 |
| 2 | Open `S-booked-not-held`. For anyone stuck, check Cal.com; fix `STAGE` by hand if a webhook was missed. | Brevo + Cal.com | 3 |
| 3 | Make.com → Scenarios → History: any red (failed) runs? Click Re-run. Check "Operations used this month" against 1,000. | Make | 3 |
| 3b | Tally → Submissions: download new intake responses as CSV into the restricted Drive folder (`intake-form.md` §1); read them before this week's sessions. | Tally + Drive | (within task 2) |
| 4 | PayPal → Activity: compare last week's programme and membership payments with `clients` / `members` lists. Add anyone missing and set `STAGE` / `OFFER_LAST`. | PayPal + Brevo | 4 |
| 5 | Referral ledger (Google Sheet): new rows from Make? Mark any referrer who reached 2 qualified referrals and send the reward (see `../referral/programme.md` §5). Update their `REFERRAL_CREDITS`. | Sheet + Brevo | 4 |
| 6 | Workshop deals: move stages, send any follow-up template due. | Brevo CRM | 3 |
| 7 | WhatsApp: remove anyone who replied STOP from broadcast lists and set `WHATSAPP_OPTIN` false in Brevo. | WhatsApp + Brevo | 2 |
| 8 | Glance at Brevo → Statistics: last 7 days opens, clicks, unsubscribes, complaints (< 0.3%). Note one line in the KPI sheet. | Brevo | 3 |
| | **Total** | | **30** |

First Monday of the month, add (10 minutes, replaces task 8 that week): run the 90-day sweep (`S-client-lapse-90` → set `STAGE = lapsed`, they enter the client win-back campaign) and the `S-sunset` rule from §6.

## 11. Monthly meditation routine (~15 minutes, when the copywriter/healer adds the next `events` entry)

1. Fill the time table for the new event (`../email/meditation-registration.md` §0) using the conversion table there. Watch the March clock changes.
2. Brevo → Automations → A1 → edit email MR1: update `[EVENT_DATE]`, the four times and `[MEET_LINK]`.
3. Create segment `S-meditation-<yyyy-mm>` (§5).
4. Campaigns → duplicate last month's MR2, MR3, MR4 and MR5 → point them at the new segment → update date, times, link and `utm_campaign` → schedule (T-24 h, T-1 h, T+2 h, T+2 h).
5. Brevo Free sends 300 emails a day. Reminder day = up to 2 emails per registrant plus automations: if a month has more than ~120 registrants, upgrade to Starter (about $9/month) for that month.

## 12. Go-live test (do once, ~30 minutes)

1. Submit each website form with a test address (`you+med@…`, `you+audio@…`, `you+contact@…`, `you+ws@…`), ticking the email box on two of them. Check: contact created, correct list, attributes filled, DOI email arrives, `MARKETING_OPTIN` turns true only after clicking.
2. Book a discovery call and an intro session in Cal.com test mode (PayPal sandbox). Check Make history, `STAGE`, `OFFER_LAST`, `TRACK_INTEREST`, and the BK emails.
3. Buy a programme and start/cancel a membership in PayPal sandbox. Check `STAGE` moves to `programme`, `member`, `lapsed` and the matching emails start.
4. Unsubscribe from a marketing email; confirm transactional emails still arrive and marketing ones stop.
