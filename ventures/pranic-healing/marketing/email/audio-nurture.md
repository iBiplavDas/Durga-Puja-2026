# Guided audio: delivery and 14-day nurture

Journey B "not ready" path in `docs/01` §5. Wiring: `../crm/automations.md` A2. Conventions and footers: `../crm/brevo-setup.md` §8.
`utm_campaign` = `2027-01-audio-nurture`. One delivery email (transactional) plus **5 marketing emails over 14 days, ending in the intro-session offer**.
Global exit: contact books anything (`STAGE` ≠ `lead`), unsubscribes, or `MARKETING_OPTIN` is not true when an email is due (they keep AN0 only).

## AN0 · Your guided audio (delivery)

| Field | Value |
| --- | --- |
| Type | Transactional |
| Trigger | Contact added to list `audio-downloaders` |
| Delay | Immediate |
| Audience filter | Everyone entering A2 |
| Subject | Your guided audio is here |
| Preview text | {{AUDIO_TITLE}}, ready when you are. |
| CTA | Open your download page → `https://{{DOMAIN}}/thank-you/download/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an0` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Here's your guided audio, {{AUDIO_TITLE}}.

[CTA: Open your download page]
Direct file: https://{{DOMAIN}}/downloads/guided-meditation.mp3

Best used with headphones, sitting down, at a time you won't be interrupted. Please don't listen while driving.

{{HEALER_FIRST_NAME}}

[Footer T]
```

## AN1 · Day 1 · How to get the most from it

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A2, after AN0 |
| Delay | 1 day after entry |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | One small habit that makes the audio work |
| Preview text | Same time, same seat, ten minutes. |
| CTA | What pranic healing is → `https://{{DOMAIN}}/what-is-pranic-healing/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an1` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Did you get a chance to listen yet? If not, no rush. One tip: pick the same time and the same seat each day. Ten minutes after waking or before sleep works for most.

What you might notice: a slower breath, warmth in the hands, a quieter mind. Some days you'll notice nothing much at all, and that's fine too. The practice is in showing up.

The audio draws on pranic healing, a no-touch energy practice. If you'd like to know what that means, here's a plain-English explainer:
[CTA: What is pranic healing?]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## AN2 · Day 3 · Why stress lingers

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A2 |
| Delay | 3 days after entry |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | Why a busy mind keeps humming at night |
| Preview text | And a 60-second reset to try tonight. |
| CTA | Read more on the blog → `https://{{DOMAIN}}/blog/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an2` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Most of us aren't short of advice about stress. What's harder is the hum that won't switch off: the day replaying at 11 pm, the tension that lingers after a hard conversation.

In pranic healing this is described as energy that has been stirred up and not yet settled. Sessions aim to help it settle, and the daily practice gives you a simple way to keep coming back to calm.

A 60-second reset for tonight: place a hand on your chest, breathe out longer than you breathe in, and with each out-breath picture the day's noise draining down into the ground. Six breaths.

More short reads on calm, rest and emotional wellbeing:
[CTA: Read the blog]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## AN3 · Day 6 · What a distance session is like

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A2 |
| Delay | 6 days after entry |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | What happens in an online session |
| Preview text | No touch, no travel, from your own sofa. |
| CTA | See the sessions → `https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an3{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

People often ask how a session can work over video. Here's what actually happens:

1. We talk for a few minutes about what you'd like support with.
2. You sit or lie comfortably with your eyes closed. I work in silence; there's no touch, so the distance doesn't matter.
3. At the end we talk about what you noticed, and I give you a short practice for the days ahead.

Afterwards, people often describe feeling lighter, calmer or simply rested. Everyone's experience is their own.

I'm based in India and book sessions in your time zone, priced in your currency.
[CTA: See the sessions]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## AN4 · Day 10 · Your questions, answered

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A2 |
| Delay | 10 days after entry |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | Is it safe? Do I need to believe in it? |
| Preview text | Honest answers to the questions I hear most. |
| CTA | Read the full FAQ → `https://{{DOMAIN}}/faq/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an4` |
| Exit | Global exit |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Three questions I'm asked most:

Is it safe alongside my doctor's care?
Pranic healing is gentle and non-invasive. It's a complement to medical care, never a replacement. Keep seeing your doctor and keep taking anything they've prescribed.

Do I have to believe in it?
No. Come curious, notice how you feel afterwards, and decide for yourself.

How do time zones and payment work?
You book in your own time zone and pay in dollars or pounds by card or PayPal. I'm in India, so evenings in the UK and mornings in the US work well.

More answers here:
[CTA: Read the FAQ]

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

## AN5 · Day 14 · Your intro session invitation

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | A2 |
| Delay | 14 days after entry |
| Audience filter | `MARKETING_OPTIN` is true AND `STAGE` is `lead` |
| Subject | Ready for a one-to-one? |
| Preview text | A 30-minute intro session, in your time zone. |
| CTA | Book an intro session → `https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an5{% if contact.MARKET == "UK" %}&cur=gbp{% endif %}` |
| Exit | End of sequence. Contact stays in `newsletter` for monthly meditation invites |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

It's been two weeks since you downloaded the audio. If it's given you a few calmer minutes, a one-to-one session is the natural next step.

The intro session is 30 minutes by video, {% if contact.MARKET == "UK" %}£35{% else %}$45{% endif %}. We focus on whatever feels heaviest right now (stress, sleep, a relationship, a decision) and you leave with a simple practice to continue on your own.

[CTA: Book an intro session]

Not sure yet? Book a free 15-minute call instead and ask me anything:
https://{{DOMAIN}}/book/?utm_source=email&utm_medium=email&utm_campaign=2027-01-audio-nurture&utm_content=an5-call

Either way, keep the audio going. It's yours to keep.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```
