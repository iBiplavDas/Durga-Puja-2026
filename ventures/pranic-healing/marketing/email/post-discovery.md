# Bookings and after the discovery call

Covers booking emails (discovery call and paid sessions), the T-24 h reminder, no-shows, and the follow-up after the free discovery call. Wiring: `../crm/automations.md` A3, A4, A5 and Cal.com §3. Conventions and footers: `../crm/brevo-setup.md` §8.
`utm_campaign` = `2027-01-post-discovery`. Cal.com already sends its own confirmation, calendar invite and cancellation emails; these add preparation and follow-up only.

## 0. Track snippet (used here and in `post-intro.md`)

`TRACK_INTEREST` comes from the Cal.com booking question or the healer's note after the call. Paste these blocks where `[TRACK_NAME]` and `[TRACK_URL]` appear.

`[TRACK_NAME]`:
```
{% if contact.TRACK_INTEREST == "calm-sleep" %}Calm and sleep reset{% elif contact.TRACK_INTEREST == "relationships" %}Relationships and forgiveness{% elif contact.TRACK_INTEREST == "clarity" %}Clarity and prosperity{% elif contact.TRACK_INTEREST == "meditation" %}Meditation and spiritual practice{% else %}6-week programme{% endif %}
```
`[TRACK_URL]` (add the UTMs of the email after it):
```
https://{{DOMAIN}}/programmes/{% if contact.TRACK_INTEREST == "calm-sleep" %}calm-and-sleep/{% elif contact.TRACK_INTEREST == "relationships" %}relationships-and-forgiveness/{% elif contact.TRACK_INTEREST == "clarity" %}clarity-and-prosperity/{% elif contact.TRACK_INTEREST == "meditation" %}meditation-and-spiritual-practice/{% endif %}
```
With no track set, the link opens `/programmes/` (all four tracks). After each discovery call the healer sets `TRACK_INTEREST` in Brevo if the client's choice changed (30 seconds).

`[PRICE_PROGRAMME]`: `{% if contact.MARKET == "UK" %}£350{% else %}$450 ($75 a session){% endif %}`

---

## BK1 · Discovery call booked: how to prepare

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Brevo event `discovery_booked` (Make M1, Cal.com `BOOKING_CREATED`) |
| Delay | Immediate |
| Audience filter | Everyone with the event |
| Subject | Your free call: how to prepare |
| Preview text | Fifteen minutes, three questions to think about. |
| CTA | What a session feels like → `https://{{DOMAIN}}/what-is-pranic-healing/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=bk1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for booking a free discovery call. Your calendar invite from Cal.com has the time (shown in your time zone) and the video link.

To make the 15 minutes count, think about:
1. What's weighing on you most right now?
2. What would feeling better look like in a month?
3. Anything you'd like to ask me about how I work?

There's nothing to buy on the call. I'll listen, answer your questions and, if it feels right, suggest a next step.

If you'd like a feel for the method first:
[CTA: What a session feels like]

Need to change the time? Use the reschedule link in your Cal.com invite.

{{HEALER_FIRST_NAME}}

[Footer T]
```

## BK2 · Paid session booked: intake form

Internal note: `[TALLY_INTAKE_URL]` is the form specified in `../crm/intake-form.md`.

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Brevo event `paid_booked` (Make M1, Cal.com `BOOKING_PAID` for intro or standard) |
| Delay | Immediate |
| Audience filter | Everyone with the event |
| Subject | Before your session: a short form |
| Preview text | Five minutes now helps us use every minute well. |
| CTA | Read the FAQ → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=bk2` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for booking your session. Your time and video link are in the Cal.com invite.

Please fill in this short intake form before we meet (about 5 minutes):
[TALLY_INTAKE_URL]

It asks what you'd like support with and includes an acknowledgement that pranic healing complements, and never replaces, care from your doctor. Your answers are private and used only to prepare your session.

On the day: a quiet room, a chair or bed where you can relax, headphones if you have them, and a glass of water.

Questions about sessions, payment or time zones:
[CTA: Read the FAQ]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## BK3 · Reminder, 24 hours before (Cal.com workflow)

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Cal.com Workflow on event types `discovery-call`, `intro-session`, `standard-session`, `programme-session` |
| Delay | 24 hours before start |
| Audience filter | The attendee |
| Subject | Tomorrow: your session with {ORGANIZER_NAME} |
| Preview text | (Cal.com sends no preview field; first line acts as preview) Your time and link inside. |
| CTA | What to expect → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=bk3` |
| Exit | Cal.com cancels it automatically if the booking is cancelled |

Subject length note: `{ORGANIZER_NAME}` renders as the healer's first name; keep that ≤ 15 characters or use `Tomorrow: your session` (22 chars).

```
Hi {ATTENDEE_NAME},

Your time and link are inside: a reminder that we meet tomorrow.

{EVENT_NAME}
{EVENT_DATE_ddd, D MMM YYYY} at {EVENT_TIME} ({TIMEZONE})
Join: {MEETING_URL}

Paid session? If you haven't yet, please complete the intake form: [TALLY_INTAKE_URL]
Need to move it? Reschedule up to 24 hours before: {RESCHEDULE_URL}

What to expect, and answers to common questions:
[CTA: What to expect]

{ORGANIZER_NAME}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## BK4 · We missed you (no-show)

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Brevo event `no_show` (healer marks the attendee as no-show in Cal.com) |
| Delay | 30 minutes after the event |
| Audience filter | Everyone with the event |
| Subject | We missed you today |
| Preview text | Life happens. Here's how to pick a new time. |
| CTA | Pick a new time → `https://{{DOMAIN}}/book/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=bk4` |
| Exit | Exit A4 if a new `discovery_booked` or `paid_booked` event arrives |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

I waited for you on the call today but we didn't connect. No problem at all. Time zones and busy days catch everyone out.

If you'd still like to talk, pick a new time that suits you:
[CTA: Pick a new time]

For a paid session, reply to this email and I'll help you rebook in line with the booking terms.

{{HEALER_FIRST_NAME}}

[Footer T]
```

## PD1 · After the discovery call: your notes and next step

| Field | Value |
| --- | --- |
| Type | Transactional: information the client asked for on the call (a reply to a specific request is not direct marketing under ICO guidance). No other offers; carries an unsubscribe line (compliance F-2) |
| Trigger | Brevo event `discovery_completed` (Cal.com `MEETING_ENDED`) |
| Delay | 2 hours after the call |
| Audience filter | Everyone with the event AND `STAGE` is `discovery_booked` or `lead` |
| Subject | Notes from our call |
| Preview text | The programme we talked about, and a practice to start today. |
| CTA | See the [TRACK_NAME] → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=pd1{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for talking with me today. As promised, here's a short recap.

A practice to start today: each evening, sit for three minutes, breathe slowly, and with each out-breath let go of one thing from the day. Small and steady matters more than long.

The programme we discussed: [TRACK_NAME]. Six weekly one-to-one sessions by video, plus a short daily practice between sessions, [PRICE_PROGRAMME]. It's built as a steady weekly rhythm rather than a one-off.
[CTA: See the programme]

{{HEALER_FIRST_NAME}}

Don't want follow-up emails? Unsubscribe: {{ unsubscribe }}
[Footer T]
```

## PD2 · Day 4 · A question I often hear

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A5 |
| Delay | 4 days after PD1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `discovery_booked`, `lead` or `client` |
| Subject | "Why six weeks, not one session?" |
| Preview text | How the programme builds, week by week. |
| CTA | See the [TRACK_NAME] → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=pd2{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Exit A5 on event `programme_purchased`, or `STAGE` becomes `intro_booked`, `programme` or `member` |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

After discovery calls, people often ask why I recommend six weeks rather than a single session.

A single session can leave you feeling lighter for a while. Old patterns of stress or worry tend to return, though, and that's where the rhythm matters:
• Weeks 1–2: clearing and settling. We work on what feels heaviest.
• Weeks 3–4: steadying. Your daily practice starts to carry more of the load.
• Weeks 5–6: building your own routine so you can keep returning to calm beyond our sessions.

The [TRACK_NAME] is {% if contact.MARKET == "UK" %}£350{% else %}$450, or $75 a session{% endif %}.
[CTA: See the programme]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## PD3 · Day 10 · Still thinking it over?

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A5 |
| Delay | 10 days after PD1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `discovery_booked`, `lead` or `client` |
| Subject | Still thinking it over? |
| Preview text | Two easy ways to begin, whenever you're ready. |
| CTA | Book an intro session → `https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-discovery&utm_content=pd3{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | End of A5. Contact moves to the monthly meditation invitations only |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

No pressure at all. I know a programme is a real commitment of time and money.

If you'd like to try a session first, the intro session is 30 minutes for {% if contact.MARKET == "UK" %}£35{% else %}$45{% endif %}:
[CTA: Book an intro session]

Or simply keep joining the free monthly group meditation. I'll send you the dates.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```
