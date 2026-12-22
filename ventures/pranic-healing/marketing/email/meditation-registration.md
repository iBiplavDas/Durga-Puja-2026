# Free group meditation: registration, reminders, follow-up

Journey A in `docs/01` §5. Conventions, footers and placeholders: `../crm/brevo-setup.md` §8. Wiring: `../crm/automations.md` A1 and `brevo-setup.md` §11.
`utm_campaign` for this sequence = `<yyyy-mm>-meditation` using the event's month (example below: `2027-01-meditation`).
Founder confirm: the meditation is called "our monthly group meditation" here. If the healer leads the {{TWIN_HEARTS_NAME}} meditation, use that token only once IIS confirms the name may be used.

## 0. Time table (fill once per event)

Events are entered in IST (`site/src/content/events/`, `start` with `+05:30`). Fill these from the event entry:

| Fill-in | Example (Sunday 17 January 2027, 8:30 pm IST) |
| --- | --- |
| `[EVENT_DATE]` | Sunday 17 January |
| `[EVENT_TIME_UK]` | 3:00 pm (UK) |
| `[EVENT_TIME_ET]` | 10:00 am (US Eastern) |
| `[EVENT_TIME_PT]` | 7:00 am (US Pacific) |
| `[EVENT_TIME_IST]` | 8:30 pm (India) |
| `[MEET_LINK]` | Google Meet link for the event |
| `[DURATION]` | 45 minutes |

Conversion from IST (2027 clock changes; check the date of each event):

| Event date in 2027 | UK | US Eastern | US Pacific |
| --- | --- | --- | --- |
| 1 Jan – 13 Mar | IST − 5 h 30 (GMT) | IST − 10 h 30 (EST) | IST − 13 h 30 (PST) |
| 14 Mar – 27 Mar | IST − 5 h 30 (GMT) | IST − 9 h 30 (EDT) | IST − 12 h 30 (PDT) |
| 28 Mar – 30 Oct | IST − 4 h 30 (BST) | IST − 9 h 30 (EDT) | IST − 12 h 30 (PDT) |
| 31 Oct – 6 Nov | IST − 5 h 30 (GMT) | IST − 9 h 30 (EDT) | IST − 12 h 30 (PDT) |
| 7 Nov – 31 Dec | IST − 5 h 30 (GMT) | IST − 10 h 30 (EST) | IST − 13 h 30 (PST) |

If the subtraction crosses midnight, write the day too (e.g. "Saturday 9:00 pm (US Pacific)"). Check with timeanddate.com's converter before scheduling.

Time block used in every email below:
```
[EVENT_DATE]
• UK: [EVENT_TIME_UK]
• US Eastern: [EVENT_TIME_ET]
• US Pacific: [EVENT_TIME_PT]
• India: [EVENT_TIME_IST]
```

---

## MR1 · Registration confirmed

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Contact added to list `meditation-registrants` (automation A1) |
| Delay | Immediate |
| Audience filter | Everyone entering A1 (no opt-in filter) |
| Subject | You're in: free group meditation |
| Preview text | Your time, your link, and how to get ready. |
| CTA | What a session feels like → `https://{{DOMAIN}}/what-is-pranic-healing/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for registering. Your place in our monthly group meditation is saved.

[time block]

Join here: [MEET_LINK]
It runs for about [DURATION]. Cameras are optional and you can stay muted throughout.

To get ready:
• Find a quiet chair where you won't be disturbed.
• Have a glass of water nearby.
• Join two minutes early so we can start together.

I'll send a reminder the day before and an hour before.

If you're curious about what happens in the session, there's a short explainer here:
[CTA: What a session feels like]

Warmly,
{{HEALER_FIRST_NAME}}

[Footer T]
```

## MR2 · Reminder, 24 hours before

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Scheduled campaign to segment `S-meditation-<yyyy-mm>` |
| Delay | Event start minus 24 hours (IST) |
| Audience filter | List `meditation-registrants` AND `EVENT_ID` = this event |
| Subject | Tomorrow: our group meditation |
| Preview text | Here are the times in the UK, US and India. |
| CTA | Read the FAQ → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr2` |
| Exit | Pause the campaign if the event is cancelled (`status: cancelled`) and send the cancellation note instead |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

A quick reminder: we meditate together tomorrow.

[time block]

Join here: [MEET_LINK]

There's nothing to prepare beyond a quiet seat. If you've never meditated before, you're very welcome: I guide every step.

Common questions (cameras, joining late, what you might feel) are answered here:
[CTA: Read the FAQ]

See you tomorrow,
{{HEALER_FIRST_NAME}}

[Footer T]
```

## MR3 · Reminder, 1 hour before

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Scheduled campaign to segment `S-meditation-<yyyy-mm>` |
| Delay | Event start minus 1 hour |
| Audience filter | List `meditation-registrants` AND `EVENT_ID` = this event |
| Subject | Starting in one hour |
| Preview text | Your link to join is inside. |
| CTA | Join link is functional; CTA → About your guide `https://{{DOMAIN}}/about/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr3` |
| Exit | As MR2 |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

We start in one hour.

[time block]

Join: [MEET_LINK]

Settle in a couple of minutes early, switch your phone to silent, and let the day go for a while.

New to my work? Here's a little about me:
[CTA: About {{HEALER_FIRST_NAME}}]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## MR4 · After the event: next steps (marketing)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | Scheduled campaign to segment `S-meditation-<yyyy-mm>` |
| Delay | Event end plus 2 hours |
| Audience filter | `S-meditation-<yyyy-mm>` AND `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | Thank you for meditating with us |
| Preview text | Three gentle ways to keep the calm going. |
| CTA | Book a free 15-minute call → `https://{{DOMAIN}}/book/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr4` (secondary text links: intro session, membership) |
| Exit | Single email. Contacts with `STAGE` above `lead` get MR5 instead |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for sitting with us today, whether you joined live or meant to and life got in the way. Next month's date will be on the free meditation page soon.

If today left you wanting more space like that, here are three ways to continue, from lightest to deepest:

1. A free 15-minute discovery call. We talk about what's on your mind (stress, sleep, a relationship, a decision) and I suggest what might suit you. No cost, no pressure.
[CTA: Book a free 15-minute call]

2. An intro session: 30 minutes, one to one, {% if contact.MARKET == "UK" %}£35{% else %}$45{% endif %}. A good first taste of personal pranic healing, by video from wherever you are.
Intro session: https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr4-intro{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}

3. The membership: weekly group healing plus this monthly meditation, {% if contact.MARKET == "UK" %}£20{% else %}$25{% endif %} a month, cancel any time.
Membership: https://{{DOMAIN}}/membership/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr4-member{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}

Whichever you choose, or none at all, I'm glad you came.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## MR5 · After the event: thank you (service)

| Field | Value |
| --- | --- |
| Type | Transactional (no offers) |
| Trigger | Scheduled campaign to segment `S-meditation-<yyyy-mm>` |
| Delay | Event end plus 2 hours |
| Audience filter | `S-meditation-<yyyy-mm>` AND NOT (`MARKETING_OPTIN` is true AND `STAGE` is `lead`) |
| Subject | Thank you for joining today |
| Preview text | A two-minute practice to take into your week. |
| CTA | Next month's date → `https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=2027-01-meditation&utm_content=mr5` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for registering for today's group meditation.

A two-minute practice for the week ahead: sit comfortably, breathe in slowly for a count of four, hold for two, breathe out for six. Repeat seven times, then sit quietly for a moment before you carry on with your day.

The next monthly date will be on the free meditation page:
[CTA: See the next date]

{{HEALER_FIRST_NAME}}

[Footer T]
```
