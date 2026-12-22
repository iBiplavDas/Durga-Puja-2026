# After the intro session, and programme onboarding

Wiring: `../crm/automations.md` A6 (post-intro) and A7 (programme). Conventions and footers: `../crm/brevo-setup.md` §8. `[TRACK_NAME]`, `[TRACK_URL]` and `[PRICE_PROGRAMME]` snippets: `post-discovery.md` §0.
`utm_campaign` = `2027-01-post-intro` (PI emails) and `2027-01-programme` (PO emails).
The post-intro sequence offers the **6-week track matching `TRACK_INTEREST`** (booking question or the healer's note after the session). Global exit for PI: event `programme_purchased`, or `STAGE` becomes `programme` or `member`.

## PI1 · Aftercare (same day)

| Field | Value |
| --- | --- |
| Type | Transactional (aftercare; no offers) |
| Trigger | Brevo event `session_completed` with `offer = intro-session` (Cal.com `MEETING_ENDED`) |
| Delay | 2 hours after the session |
| Audience filter | Everyone with the event |
| Subject | After your session: three simple things |
| Preview text | Water, rest, and a practice for this week. |
| CTA | Questions after a session → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-intro&utm_content=pi1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for today's session. For the rest of the day:
1. Drink plenty of water.
2. Go easy on yourself: an early night if you can, and less screen time.
3. Notice how you feel over the next few days. Some people feel calmer, some feel tired, some notice little at first. All of it is normal.

Your practice for this week: three minutes each evening, breathing out slowly and letting the day go, as we did together.

If anything comes up, the answers to common after-session questions are here, or just reply:
[CTA: Questions after a session]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## PI2 · Day 1 · The programme that fits what you shared

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A6 |
| Delay | 1 day after PI1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `client` |
| Subject | Your next step: six weeks of support |
| Preview text | The programme that matches what you shared. |
| CTA | See the [TRACK_NAME] → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-intro&utm_content=pi2{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Yesterday's session was a first step. If you'd like to keep going, the programme that fits what you shared is the [TRACK_NAME]:

• Six weekly one-to-one sessions by video, booked in your time zone
• A short daily practice between sessions, so you're not relying on me alone
• A check-in at the halfway point to adjust what we focus on

{% if contact.MARKET == "UK" %}£350 for all six sessions.{% else %}$450 for all six sessions, which is $75 a session instead of the usual $85.{% endif %}
[CTA: See the programme]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## PI3 · Day 4 · What the six weeks look like

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A6 |
| Delay | 4 days after PI1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `client` |
| Subject | Week by week: what the programme covers |
| Preview text | Clearing, steadying, then building your own routine. |
| CTA | See the [TRACK_NAME] → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-intro&utm_content=pi3{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Here's how the [TRACK_NAME] unfolds:

Weeks 1–2: Clearing. We work on what feels heaviest, as in your intro session, and you start a five-minute daily practice.
Weeks 3–4: Steadying. We check in on what's shifted and adjust. Your practice grows a little.
Weeks 5–6: Your own rhythm. We focus on keeping the calm in everyday life, and you finish with a routine you can carry on alone.

You pick each session time in your own time zone, and you can reschedule up to 24 hours ahead.
[CTA: See the programme]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## PI4 · Day 8 · Two ways to continue

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A6 |
| Delay | 8 days after PI1 |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `client` |
| Subject | Programme or membership? |
| Preview text | Deeper one-to-one work, or a weekly group rhythm. |
| CTA | See the [TRACK_NAME] → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-intro&utm_content=pi4{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | End of A6 |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

A last note on next steps, then I'll leave it with you.

If you want focused one-to-one support: the [TRACK_NAME], six sessions, [PRICE_PROGRAMME].
[CTA: See the programme]

If you'd rather have a lighter, regular rhythm: the membership gives you weekly group healing plus the monthly group meditation for {% if contact.MARKET == "UK" %}£20{% else %}$25{% endif %} a month, cancel any time.
https://{{DOMAIN}}/membership/?utm_source=email&utm_medium=email&utm_campaign=2027-01-post-intro&utm_content=pi4-member{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}

Or book a single 60-minute session ({% if contact.MARKET == "UK" %}£65{% else %}$85{% endif %}) whenever you need one. Whatever suits you.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

---

## PO1 · Programme welcome

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Brevo event `programme_purchased` (Make M2, PayPal capture) |
| Delay | Immediate |
| Audience filter | Everyone with the event |
| Subject | Welcome to your six weeks |
| Preview text | How to book your first session, and what to expect. |
| CTA | Your programme page → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-programme&utm_content=po1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Welcome to the [TRACK_NAME]. Thank you for trusting me with the next six weeks.

1. Book your six sessions here (one a week works best): [CAL_PROGRAMME_SESSION_LINK]
   This link is just for you; there's nothing more to pay.
2. If you haven't filled in the intake form yet: [TALLY_INTAKE_URL]
3. Your first daily practice is below. Five minutes, morning or evening.

Daily practice, weeks 1–2: sit comfortably, breathe in for four, out for six. With each out-breath, let one worry go. Finish by sitting quietly for a minute and noticing how you feel.

Rescheduling: up to 24 hours before a session, using the link in each invite.
Your programme overview: [CTA: Your programme page]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## PO2 · Mid-point check-in (day 21)

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | A7 |
| Delay | 21 days after PO1 |
| Audience filter | `STAGE` is `programme` or `member` |
| Subject | Halfway there: a quick check-in |
| Preview text | Three questions, and your practice for weeks 3–4. |
| CTA | Your programme page → `[TRACK_URL]?utm_source=email&utm_medium=email&utm_campaign=2027-01-programme&utm_content=po2` |
| Exit | Exit if `STAGE` = `lapsed` (refund) |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

We're about halfway through. Before our next session, take a minute with these:
1. What feels different from three weeks ago, even slightly?
2. What still feels heavy?
3. How often are you managing the daily practice? (Honest answers welcome.)

Reply with a line or two, or bring them to the session.

Your practice for weeks 3–4: add one minute at the end where you picture yourself calm and at ease in the situation that's been hardest. Then let it go and carry on with your day.

Sessions booked for all six weeks? If not: [CAL_PROGRAMME_SESSION_LINK]
[CTA: Your programme page]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## PO3 · Programme complete (day 42)

| Field | Value |
| --- | --- |
| Type | Transactional, with one membership mention only if `MARKETING_OPTIN` is true (conditional block) |
| Trigger | A7 |
| Delay | 42 days after PO1 |
| Audience filter | `STAGE` is `programme` |
| Subject | Six weeks: keeping your calm going |
| Preview text | Your routine from here, and what comes next. |
| CTA | Keep a weekly rhythm (membership) → `https://{{DOMAIN}}/membership/?utm_source=email&utm_medium=email&utm_campaign=2027-01-programme&utm_content=po3{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` (shown only to `MARKETING_OPTIN` true; others see the FAQ link `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-programme&utm_content=po3-faq`) |
| Exit | End of A7. Client enters `S-client-lapse-90` logic if no further booking |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

You've reached the end of your six weeks. Thank you for the time and care you've put in.

Your routine from here: keep the five-minute daily practice, and give yourself one longer sit each week. When life gets loud, go back to the weeks 1–2 breathing.

{% if contact.MARKETING_OPTIN %}If you'd like company along the way, the membership gives you weekly group healing and the monthly group meditation for {% if contact.MARKET == "UK" %}£20{% else %}$25{% endif %} a month, cancel any time.
[CTA: Keep a weekly rhythm]

One small ask: if a friend or family member might like this kind of support, you're welcome to pass on my details. When two people you refer become clients, I'll give you a free 60-minute session as a thank-you. They just enter your code, {{ contact.REFERRER_CODE }}, when they book.
{% else %}Questions about keeping up your practice: [FAQ link]{% endif %}

{{HEALER_FIRST_NAME}}

{% if contact.MARKETING_OPTIN %}Unsubscribe: {{ unsubscribe }}{% endif %}
[Footer T]
```
