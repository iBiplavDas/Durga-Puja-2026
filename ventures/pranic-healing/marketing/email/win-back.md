# Win-back: lapsed members, quiet clients, inactive subscribers

Wiring: `../crm/automations.md` A9 (members), T15 (clients quiet 90 days), T16 (sunset). Conventions and footers: `../crm/brevo-setup.md` §8.
`utm_campaign` = `2027-01-win-back` (automation) or `<yyyy-mm>-win-back` (monthly campaigns). No discounts are offered: prices stay at charter values.
Global exit for A9: contact added to `members` again.

## WB1 · Membership cancelled: confirmation

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Brevo event `membership_ended` (PayPal cancel / suspend / expire via Make M2) |
| Delay | Immediate |
| Audience filter | Everyone with the event |
| Subject | Your membership has ended |
| Preview text | Thank you for being part of the group. |
| CTA | Free monthly meditation → `https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=2027-01-win-back&utm_content=wb1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

This confirms your membership has ended and no further payments will be taken. If it ended because of a payment problem rather than your choice, update your card in PayPal and reply to this email; I'll restore your place.

Thank you for sitting with the group. You're always welcome at the free monthly group meditation:
[CTA: See the next date]

If you have a moment, I'd be grateful for one line in reply: what would have made the membership more useful for you?

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WB2 · Day 7 · The door stays open

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A9 |
| Delay | 7 days after WB1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lapsed` |
| Subject | A practice to keep, and an open door |
| Preview text | Five minutes a day to carry on on your own. |
| CTA | Rejoin the membership → `https://{{DOMAIN}}/membership/?utm_source=email&utm_medium=email&utm_campaign=2027-01-win-back&utm_content=wb2{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

A gift to carry on with: each morning, before your phone, sit for five minutes. Breathe in for four, out for six. On each out-breath, let go of one thing you don't need to carry today.

If you miss the weekly rhythm, you can rejoin any time at {% if contact.MARKET == "UK" %}£20{% else %}$25{% endif %} a month, cancel whenever you like.
[CTA: Rejoin the membership]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## WB3 · Day 30 · A different kind of support?

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A9 |
| Delay | 30 days after WB1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lapsed` |
| Subject | Would one-to-one suit you better? |
| Preview text | A free 15-minute call to find what fits now. |
| CTA | Book a free call → `https://{{DOMAIN}}/book/?utm_source=email&utm_medium=email&utm_campaign=2027-01-win-back&utm_content=wb3` |
| Exit | End of A9 |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Group sessions suit some seasons of life and not others. If something specific is on your mind now, a short one-to-one conversation might be more useful.

Book a free 15-minute call and we'll work out what fits: a single session ({% if contact.MARKET == "UK" %}£65{% else %}$85{% endif %}), a 6-week programme, or simply the free monthly meditation.
[CTA: Book a free call]

This is my last note about it. You'll still get the monthly meditation dates unless you unsubscribe.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## WB-C1 · Clients quiet for 90 days (monthly campaign)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | Monthly campaign after the healer's 90-day sweep (`brevo-setup.md` §10) |
| Delay | First Tuesday of the month, 18:30 IST |
| Audience filter | `STAGE` is `lapsed` AND not in list `members` AND in list `clients` AND `MARKETING_OPTIN` is true AND `LAST_BOOKING_TS` between 90 and 120 days ago |
| Subject | How have you been? |
| Preview text | A quick hello, and this month's free meditation. |
| CTA | Book a session → `https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=<yyyy-mm>-win-back&utm_content=wbc1{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Sent once per contact (the 90–120 day window) |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

It's been a few months since our last session and I wanted to say hello. How have you been?

If life has got busy again and you'd like a reset, single 60-minute sessions are {% if contact.MARKET == "UK" %}£65{% else %}$85{% endif %}, booked in your time zone:
[CTA: Book a session]

Or come along to this month's free group meditation, no booking needed beyond a quick sign-up: https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=<yyyy-mm>-win-back&utm_content=wbc1-med

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## WB-L1 · Inactive subscribers (sunset, monthly campaign)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | Monthly campaign to segment `S-sunset` (`brevo-setup.md` §6) |
| Delay | First Monday of the month, 18:30 IST |
| Audience filter | `S-sunset` (`MARKETING_OPTIN` is true, no opens/clicks 90 days, `STAGE` is `lead`) |
| Subject | Still want these emails? |
| Preview text | One click keeps you on the list. Otherwise, no hard feelings. |
| CTA | Yes, keep me posted → `https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=<yyyy-mm>-win-back&utm_content=wbl1` |
| Exit | Clicked → stays. No click in 14 days → healer sets `MARKETING_OPTIN` false |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

I haven't seen you open my emails for a while, so I'd rather check than keep filling your inbox.

If you'd like to keep hearing about the free monthly meditation and calm practices, click below and you'll stay on the list:
[CTA: Yes, keep me posted]

If not, do nothing and I'll stop sending these in two weeks. You can always sign up again from the website.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```
