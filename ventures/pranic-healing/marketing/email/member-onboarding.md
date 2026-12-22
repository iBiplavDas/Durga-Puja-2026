# Membership: welcome, onboarding and monthly update

Membership = weekly group distance healing + the monthly group meditation, `$25` / `£20` a month (PayPal Subscriptions). Wiring: `../crm/automations.md` A8 and T18. Conventions and footers: `../crm/brevo-setup.md` §8.
`utm_campaign` = `2027-01-member-onboarding`; the monthly update uses `<yyyy-mm>-member-update`.
Fill-ins: `[WEEKLY_DAY_TIME]` (e.g. "Wednesdays, 8:00 pm IST = 2:30 pm UK = 9:30 am US Eastern = 6:30 am US Pacific", using the table in `meditation-registration.md` §0), `[MEMBER_MEET_LINK]` (one recurring Google Meet link), `[PAYPAL_MANAGE_URL]` = `https://www.paypal.com/myaccount/autopay/`.
Founder confirm: if the monthly meditation is the {{TWIN_HEARTS_NAME}} meditation, use that token only after IIS confirms the name.
Global exit: removed from list `members` (cancellation → A9 win-back).

## MB1 · Welcome to the membership

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Contact added to list `members` (Make M2 on `BILLING.SUBSCRIPTION.ACTIVATED`) |
| Delay | Immediate |
| Audience filter | Everyone entering A8 |
| Subject | Welcome to the membership |
| Preview text | Your weekly link and how group healing works. |
| CTA | Membership details → `https://{{DOMAIN}}/membership/?utm_source=email&utm_medium=email&utm_campaign=2027-01-member-onboarding&utm_content=mb1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Welcome. I'm so glad you're here.

Weekly group healing: [WEEKLY_DAY_TIME]
Your link (the same every week, please keep it private): [MEMBER_MEET_LINK]

How it works: join a few minutes early, sit or lie comfortably, cameras optional. I guide a short settling practice, then work for the group in silence. You can also simply be "present at a distance": if you can't join live, sit quietly at the same time; in this tradition the group healing is offered to all members, whether or not you join live.

Monthly group meditation: the date comes to your inbox each month with times for your zone.

Managing your membership: you can cancel any time in PayPal ([PAYPAL_MANAGE_URL]) or by replying to this email.

[CTA: Membership details]

{{HEALER_FIRST_NAME}}

[Footer T]
```

Founder confirm: "present at a distance" participation describes the healer's own practice; keep only if the healer works this way.

## MB2 · Day 3 · Getting the most from your weeks

| Field | Value |
| --- | --- |
| Type | Transactional (service; no offers) |
| Trigger | A8 |
| Delay | 3 days after MB1 |
| Audience filter | In list `members` |
| Subject | Three habits members find helpful |
| Preview text | Small things that make the weekly session land. |
| CTA | Read the FAQ → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-member-onboarding&utm_content=mb2` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

A few habits that help the weekly session settle into your life:

1. Put it in your calendar as a recurring event, with a 10-minute alert.
2. Set an intention before each session: one word for what you'd like more of this week (calm, patience, rest).
3. Drink water afterwards and keep the next half hour gentle if you can.

Questions about the membership, time zones or payment:
[CTA: Read the FAQ]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## MB3 · Day 10 · Share it with someone (referral)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A8 |
| Delay | 10 days after MB1 |
| Audience filter | In list `members` AND `MARKETING_OPTIN` is true |
| Subject | Know someone who could use some calm? |
| Preview text | A thank-you from me when two friends join. |
| CTA | Free discovery call (link to share) → `https://{{DOMAIN}}/book/?utm_source=referral&utm_medium=referral&utm_campaign=2027-01-referral&utm_content=mb3` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Word of mouth means a lot to a small practice like mine. If someone you know might like support with stress, sleep or a hard season, you're welcome to pass on this link to a free 15-minute call:
[CTA: Free discovery call]

When they book, they can enter your referral code: {{ contact.REFERRER_CODE | default : "your name" }}

As a thank-you, when two people you refer become paying clients, you receive one free 60-minute session (up to three a year). Full terms: https://{{DOMAIN}}/terms/

Please only share with people who'd welcome it. I never contact anyone you mention unless they get in touch first.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## MB4 · Day 25 · One-to-one alongside the group

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A8 |
| Delay | 25 days after MB1 |
| Audience filter | In list `members` AND `MARKETING_OPTIN` is true AND `OFFER_LAST` does not start with `programme-` |
| Subject | When you'd like more focused support |
| Preview text | Group healing for rhythm; programmes for depth. |
| CTA | Explore the programmes → `https://{{DOMAIN}}/programmes/?utm_source=email&utm_medium=email&utm_campaign=2027-01-member-onboarding&utm_content=mb4{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | End of A8 |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

You've had a month of weekly group healing. Thank you for being part of it.

Group sessions are wonderful for rhythm. Sometimes, though, there's one thing (a relationship, a decision, evenings that won't settle) that needs focused attention. That's what the 6-week programmes are for: six one-to-one sessions and a daily practice, {% if contact.MARKET == "UK" %}£350{% else %}$450 ($75 a session){% endif %}, in one of four tracks:
• Calm and sleep reset
• Relationships and forgiveness
• Clarity and prosperity
• Meditation and spiritual practice

[CTA: Explore the programmes]

Your membership continues as normal alongside a programme.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## MB-M · Monthly member update (campaign template)

| Field | Value |
| --- | --- |
| Type | Transactional (service schedule for paying members; no offers) |
| Trigger | Campaign, duplicated monthly by the healer (`brevo-setup.md` §11) |
| Delay | First Monday of the month, 18:30 IST |
| Audience filter | List `members` |
| Subject | This month in the membership |
| Preview text | Weekly dates, the monthly meditation, one practice. |
| CTA | This month's meditation → `https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=<yyyy-mm>-member-update&utm_content=mbm` |
| Exit | — |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

This month's weekly group healing: [WEEKLY_DATES] at [WEEKLY_DAY_TIME]
Link (unchanged): [MEMBER_MEET_LINK]

Monthly group meditation: [time block from meditation-registration.md]
[CTA: This month's meditation]

Practice for the month: [ONE_PRACTICE_IN_3_SENTENCES]

Any dates I'm away: [AWAY_DATES or "none this month"]

{{HEALER_FIRST_NAME}}

[Footer T]
```
