# Referral programme: one free session per two referred clients

Source: business plan, "Diaspora community" channel: "A referral credit of one free session per two referred clients." Wiring: `../crm/automations.md` M1 (Route A, C) and M2 (Routes P, S); attributes `REFERRER_CODE`, `REFERRED_BY`, `REFERRAL_QUALIFIED`, `REFERRAL_CREDITS` (`../crm/brevo-setup.md` §2.2). These are CRM-only attributes; the website lead API never writes them.

## 1. The offer in one line

When **two** people you referred become **paying clients**, you get **one free 60-minute standard session** (worth $85 / £65).

## 2. Who counts

| | Rule |
| --- | --- |
| Referrer | Anyone 18+ who has had at least one paid session, bought a programme or holds a membership (`STAGE` is `client`, `programme`, `member` or `lapsed` with a past purchase). They have a `REFERRER_CODE`. |
| Referred client | A person 18+ who is new to the practice (no earlier paid booking or purchase in Brevo) and who gives the referrer's code or name when booking. |
| "Paying client" | The referred person's first paid session (intro or standard) has taken place, **or** they bought a 6-week programme or started a membership and did not take a refund in the first 14 days. Free discovery calls, free meditations and workshop attendance don't count. |
| Not eligible | Referring yourself (including under a second email), referrals from the healer's own household, workshop buyers (organisations). |

## 3. How referrals are captured

1. **The code.** Make M1 Route C gives every client a code the first time a paid session ends: first name in capitals (up to 8 letters) + the last 4 digits of their Brevo contact id, e.g. `PRIYA4821`. Stored in `REFERRER_CODE`. Members who never had a session get one from the healer when they ask (create it the same way).
2. **Sharing.** The client passes on the link `https://{{DOMAIN}}/book/?utm_source=referral&utm_medium=referral&utm_campaign=2027-01-referral` and their code (W-share text in §7). The practice never contacts the friend directly.
3. **Booking question.** Cal.com asks every booker (discovery, intro, standard): "Referral code or the name of the person who referred you (optional). If you add one, we'll let them know only that a referral has qualified, never any details about you or your sessions." (identifier `referral_code`). Make writes the answer into `REFERRED_BY` on the new contact and sets `LEAD_SOURCE = referral` if the contact is new.
4. **Name instead of code.** If someone typed a name, the healer finds the referrer in Brevo during the weekly routine and replaces `REFERRED_BY` with the right code. If the referral is only mentioned on a call, the healer sets `REFERRED_BY` by hand.
5. **Qualifying.** When the referred person's first paid session ends (M1 Route C) or they buy a programme or membership (M2 Routes P, S), Make sets `REFERRAL_QUALIFIED = true` on them and adds a row to the Google Sheet **Referral ledger**.

## 4. Referral ledger (Google Sheet, one row per qualified referral)

| Column | Filled by | Example |
| --- | --- | --- |
| Date qualified | Make | 2027-02-14 |
| Referred email | Make | friend@example.com |
| Referrer code (`REFERRED_BY`) | Make | PRIYA4821 |
| Qualifying event | Make | session held / programme bought / membership started |
| Refund window clear (programme/membership: +14 days) | Healer | yes |
| Counts towards reward # | Healer | 1 or 2 |
| Reward issued (date) | Healer | 2027-02-20 |
| Notes | Healer | |

A pivot tab counts clear, unrewarded referrals per referrer code. Weekly routine task 5 (`../crm/brevo-setup.md` §10) checks it.

## 5. When and how the credit is issued

1. A referrer reaches **2** clear, unrewarded referrals in the ledger.
2. Within **7 days**, the healer: marks both rows "Reward issued", adds 1 to the referrer's `REFERRAL_CREDITS` in Brevo, and sends email R1 (§6) with the hidden Cal.com event link `thank-you-session` (60 min, no payment).
3. The referrer books the free session like any other. The healer checks the ledger when the booking arrives.
4. The credit expires **12 months** after it is issued.

## 6. Limits

- Maximum **3** free sessions per referrer in any 12 months (`REFERRAL_CREDITS` ≤ 3; reset the count yearly on the issue date).
- One referred client counts once, for one referrer (the first code given wins).
- No cash value, not exchangeable for programmes or membership months. It can be given to a family member aged 18+ (useful for diaspora families booking for parents).
- If a qualifying purchase is refunded within 14 days, that referral no longer counts; an already-issued reward is not taken back.
- The practice may end or change the programme with 30 days' notice on the website; credits already issued stay valid.

## 7. Messages

### R1 · Your free session (reward email)

| Field | Value |
| --- | --- |
| Type | Transactional (delivers a reward the client earned) |
| Trigger | Healer sends from a saved Brevo template when §5 step 2 is reached |
| Delay | Within 7 days of the second referral qualifying |
| Audience filter | The referrer |
| Subject | A thank-you: your free session |
| Preview text | Two of your referrals have qualified. Thank you. |
| CTA | About sessions → `https://{{DOMAIN}}/sessions/?utm_source=email&utm_medium=email&utm_campaign=2027-01-referral&utm_content=r1` |
| Exit | Single email |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

Two of your referrals have now qualified. Thank you. Recommendations mean a great deal to a small practice.

Your free 60-minute session is ready to book with this private link (no payment needed):
[CAL_THANK_YOU_SESSION_LINK]

It's valid until [EXPIRY_DATE] and you're welcome to give it to a family member aged 18+.
More about sessions: [CTA: About sessions]

With gratitude,
{{HEALER_FIRST_NAME}}

[Footer T]
```

### R2 · Referral invitation for clients (marketing)

| Field | Value |
| --- | --- |
| Type | Marketing |
| Trigger | Quarterly campaign by the healer (members get MB3 instead) |
| Delay | First week of Jan, Apr, Jul, Oct, 18:30 IST |
| Audience filter | List `clients` AND not in list `members` AND `MARKETING_OPTIN` is true AND `REFERRER_CODE` is not empty |
| Subject | Know someone who could use some calm? |
| Preview text | A free session from me when two friends start. |
| CTA | Free discovery call (link to share) → `https://{{DOMAIN}}/book/?utm_source=referral&utm_medium=referral&utm_campaign=2027-01-referral&utm_content=r2` |
| Exit | Single email per quarter |

```
Hi {{ contact.FIRSTNAME | default : "there" }},

If someone you know might like support with stress, sleep or a difficult season, you're welcome to pass on this link to a free 15-minute call:
[CTA: Free discovery call]

Ask them to enter your code when they book: {{ contact.REFERRER_CODE }}

When two people you refer become paying clients, I'll give you a free 60-minute session, up to three a year. Terms: https://{{DOMAIN}}/terms/

Please only share with people who'd welcome it. I never contact anyone you mention unless they reach out first. If you post about it publicly, please mention that you get a free session for referrals.

{{HEALER_FIRST_NAME}}

You're getting this because you confirmed you'd like emails from {{PRACTICE_NAME}}.
{{BUSINESS_LEGAL_NAME}}, {{BUSINESS_ADDRESS}}
Unsubscribe: {{ unsubscribe }} · Update preferences: {{ update_profile }}
Pranic healing is a complementary wellbeing practice. It supports, and never replaces, care from your doctor.
```

### W-share · Text a client can forward (WhatsApp or SMS, sent by the client, not the practice)

```
I've been having online sessions with {{HEALER_FIRST_NAME}} ({{PRACTICE_NAME}}) for calm and stress. You can book a free 15-minute call to see if it suits you: https://{{DOMAIN}}/book/?utm_source=referral&utm_medium=referral&utm_campaign=2027-01-referral
If you book, put my code [CODE] in the referral box. (Full disclosure: I get a free session if two friends start.)
```

## 8. Compliance notes

- **Referee privacy (compliance G-2):** the referrer is told only that a referral has qualified, never who booked, when, or anything about their sessions. Brand-copywriter adds to `privacy.md` §2: "**Referrals:** if you give a referral code, we tell the referrer only that a referral has qualified for their thank-you session."
- **Privacy / PECR / CAN-SPAM:** the practice never emails or messages a referred person until they book or sign up themselves. No "enter your friend's email" form.
- **Endorsements (UK CAP Code, US FTC Endorsement Guides):** referrers who post publicly about the practice while using a code have a material connection and should say so; R2 and W-share ask them to. Referrers must not describe results or health outcomes; the healer does not repost referral content that does.
- **Wellbeing only:** no message in this programme describes what a session will achieve.

## 9. KPIs (added to the weekly KPI line)

Referral share of new paying clients (starting assumption: ≥ 20% in months 1–6, while the diaspora wedge leads; tune with real data), rewards issued per month, average days from referral booking to qualification.

---

## Terms text for terms.md

> **Hand-off → brand-copywriter via the PM.** Paste the block below into `site/src/content/pages/terms.md` as its own section. Replace founder tokens only through the site's token system. Prices here are written as tokens to match the content contract.

```markdown
## Referral thank-you

1. If you have had at least one paid session, programme or membership with us, you can refer friends and family using your personal referral code.
2. When two people you referred become paying clients, we will give you one free 60-minute standard session (normally {{PRICE:standard-session}}).
3. A referred person counts as a paying client once their first paid session has taken place, or once they have bought a 6-week programme or started a membership and not requested a refund within 14 days. Free discovery calls, free group meditations and workshops do not count.
4. The referred person must be new to {{PRACTICE_NAME}}, aged 18 or over, and must give your code or name when booking. Each referred person counts once, for the first referrer named.
5. You cannot refer yourself, including under another email address.
6. You can earn up to three free sessions in any 12-month period. Each free session must be used within 12 months of being issued. It has no cash value and cannot be exchanged for other services, but you may give it to a family member aged 18 or over.
7. We will email you a private booking link within 7 days of your second referral qualifying.
8. If you share your code publicly (for example on social media), please say that you receive a free session for referrals. Please do not describe health results.
9. We never contact the people you refer unless they contact us first.
10. We may change or end the referral scheme with 30 days' notice on this page. Free sessions already issued remain valid.
```
