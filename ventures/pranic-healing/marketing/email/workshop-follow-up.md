# Workshop enquiries (B2B) and general contact acknowledgement

Journey D in `docs/01` §5. Wiring: `../crm/automations.md` A10 and the Brevo **Workshops** deals pipeline (`../crm/brevo-setup.md` §9). Conventions and footers: `brevo-setup.md` §8.
`utm_campaign` = `2027-01-workshop`. Workshop: 60–90 minutes, online, meditation-led, `$500–750` / `£400–600` by length and group size, invoiced through PayPal.
WS1 is automatic. WS2–WS4 are **saved templates** the healer sends from Brevo (Transactional → Templates → Send a test / or from the deal's email tab) when the deal reaches the stage named. They are one-to-one replies to the organisation's own enquiry, so they are transactional; WS5 is marketing.
Fill-ins: `[ORG]` = `{{ contact.ORGANISATION }}`, `[FEE]` = quoted fee in the client's currency, `[PROPOSAL_PDF]`, `[PAYPAL_INVOICE_LINK]`, `[DATE_OPTIONS]`, `[FEEDBACK_FORM_URL]` (Tally).

## CE1 · Contact form acknowledgement

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Contact added to list `contact-enquiries` (A10) |
| Delay | Immediate |
| Audience filter | Everyone entering |
| Subject | Thanks, I've got your message |
| Preview text | I'll reply within one working day (India time). |
| CTA | Read the FAQ → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ce1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for getting in touch. I read every message myself and will reply within one working day. I'm in India (IST), so replies to the UK and US often arrive overnight.

Many common questions about sessions, time zones and payment are answered here:
[CTA: Read the FAQ]

Please don't send medical details by email. If something is urgent or worrying about your health, contact your doctor or local emergency services.

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WS1 · Workshop enquiry received

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Contact added to list `workshop-leads` (A10) |
| Delay | Immediate |
| Audience filter | Everyone entering |
| Subject | Your workshop enquiry |
| Preview text | Next step: a 15-minute call to shape the session. |
| CTA | Workshop overview → `https://{{DOMAIN}}/workshops/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ws1` |
| Exit | Single email. Healer creates the deal within 1 working day |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for your enquiry about a stress and meditation workshop for {{ contact.ORGANISATION | default : "your team" }}.

Next step: a short call so I can understand your group (size, time zones, what the team is dealing with) and suggest a format. I'll email you within one working day with times, or you can reply with two or three that suit you.

In the meantime, here's the workshop overview:
[CTA: Workshop overview]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WS2 · Proposal (deal stage → Proposal sent)

| Field | Value |
| --- | --- |
| Type | Transactional (one-to-one reply to the enquiry) |
| Trigger | Healer moves the deal to `Proposal sent` and sends this template |
| Delay | Within 1 working day of the call |
| Audience filter | The enquiry contact for that deal |
| Subject | Proposal: stress workshop for your team |
| Preview text | Format, outline, dates and fee. |
| CTA | Workshop page to share internally → `https://{{DOMAIN}}/workshops/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ws2` |
| Exit | Deal moves to `Invoiced` or `Lost` |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for the conversation. As discussed, here's my proposal for [ORG]:

Format: [60 / 90] minutes, live online (Google Meet or your Zoom/Teams), up to [N] participants.
Outline:
1. Arriving and settling (5 min)
2. How everyday stress builds up, and simple ways to release it (15 min)
3. Guided breathing practice (10 min)
4. Group meditation, guided (20–30 min)
5. A take-home five-minute practice and questions (10–20 min)

Fee: [FEE], invoiced through PayPal (card or PayPal; pay within 14 days of the invoice).
Dates I can offer: [DATE_OPTIONS]
Full proposal: [PROPOSAL_PDF]

The session is a wellbeing activity and not a clinical or occupational-health service.

A page you can share with colleagues:
[CTA: Workshop overview]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WS3 · Proposal follow-up (no reply after 5 working days)

| Field | Value |
| --- | --- |
| Type | Transactional (one-to-one follow-up) |
| Trigger | Deal still at `Proposal sent` after 5 working days (healer's weekly routine, task 6) |
| Delay | 5 working days after WS2 |
| Audience filter | The enquiry contact for that deal |
| Subject | Any questions about the proposal? |
| Preview text | Happy to adjust the format or dates. |
| CTA | Workshop overview → `https://{{DOMAIN}}/workshops/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ws3` |
| Exit | Reply received, or deal set to `Lost` after a second unanswered week |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Just checking the proposal reached you. If the timing, length or budget needs adjusting, tell me what would work and I'll adapt it. A shorter 60-minute session at the lower fee is often easier to get approved as a first step.

[CTA: Workshop overview]

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WS4 · After the workshop (deal stage → Delivered)

| Field | Value |
| --- | --- |
| Type | Transactional (service follow-up for a delivered booking) |
| Trigger | Healer moves the deal to `Delivered` and sends this template |
| Delay | Next working day after the workshop |
| Audience filter | The enquiry contact for that deal |
| Subject | Thank you, and a two-minute feedback form |
| Preview text | Plus the take-home practice to share with the team. |
| CTA | Free monthly meditation (to share with the team) → `https://{{DOMAIN}}/free-meditation/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ws4` |
| Exit | Deal → `Won – follow-up` |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Thank you for having me with [ORG]. It was a pleasure to sit with the team.

1. Take-home practice to forward to participants: [PRACTICE_TEXT_OR_PDF]
2. A two-minute feedback form (anonymous, helps me improve): [FEEDBACK_FORM_URL]
3. Anyone who'd like to keep practising is welcome at my free monthly online group meditation:
[CTA: Free monthly meditation]

If the team would like a follow-up session or a short series, reply and we can plan it.

{{HEALER_FIRST_NAME}}

[Footer T]
```

## WS5 · 60 days later: a follow-up session? (marketing)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | Brevo deal stage `Won – follow-up` for 60 days (healer sends from a saved campaign to the contact) |
| Delay | 60 days after WS4 |
| Audience filter | List `workshop-leads` AND `MARKETING_OPTIN` is true |
| Subject | A follow-up session for your team? |
| Preview text | A refresher to help the practice stick. |
| CTA | Enquire about a follow-up → `https://{{DOMAIN}}/workshops/?utm_source=email&utm_medium=email&utm_campaign=2027-01-workshop&utm_content=ws5` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

It's been a couple of months since our workshop with [ORG]. Busy seasons come round again, and a refresher can help the practice stick.

Options: another single session ({% if contact.MARKET == "UK" %}£400–600{% else %}$500–750{% endif %} depending on length and group size), or a short series across a quarter.
[CTA: Enquire about a follow-up]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```
