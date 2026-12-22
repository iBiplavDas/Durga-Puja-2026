# WhatsApp: opt-in rules and message templates

Tool: **WhatsApp Business app** (free), manual broadcast lists (`docs/02` §2). The templates below are written to Meta's WhatsApp Business template format (name, category, language, variables `{{1}}`…, footer, buttons) so they can be submitted for approval unchanged if the practice later moves to the WhatsApp Business Platform/API. Until then, save them as **Quick replies** in the app (Business tools → Quick replies) and paste them.
Conventions: founder tokens (`{{PRACTICE_NAME}}`, `{{HEALER_FIRST_NAME}}`, `{{DOMAIN}}`) are replaced with real values before saving; Meta variables `{{1}}`, `{{2}}` stay as they are. Links use UTMs from `docs/05` §4: `utm_source=whatsapp`, `utm_medium=community`.

## 1. Rules (read before sending anything)

1. **Opt-in only.** Message a contact only if they ticked the WhatsApp box on a website form (`WHATSAPP_OPTIN` true in Brevo, segment `S-whatsapp`) or messaged the practice first and then said yes when asked. Never add numbers from community groups, temple lists, or a friend's referral.
2. **Record it.** If someone opts in by message, set `WHATSAPP_OPTIN` true and `WHATSAPP` in Brevo the same day, and keep the chat (it is the consent record).
3. **Opt-out.** Every marketing message ends with "Reply STOP to stop these messages." On STOP: reply once with "Done, you won't get any more messages from us. Take care.", remove them from every broadcast list and set `WHATSAPP_OPTIN` false in Brevo within 24 hours (weekly routine task 7, but do it the same day if you can).
4. **Broadcast lists, never groups.** Use Broadcast lists (Chats → ⋮ → New broadcast). Recipients can't see each other. Do not add people to WhatsApp groups without their explicit request.
5. **Broadcasts reach only people who saved the number.** That's why W1 asks them to save it. Up to 256 contacts per list.
6. **Lists by time zone:** `UK`, `US East`, `US West`, `India & other`. Send in the recipient's daytime (09:00–20:00 their time).
7. **Frequency cap:** at most **4 messages a month** per person in total: the monthly meditation invitation (W4) and the reminder (W2), plus one-to-one booking reminders (W3) and member reminders (W5) only for people who booked or joined.
8. **No medical advice by message.** Never discuss symptoms, conditions or medication on WhatsApp. If someone raises a health concern, reply with: "Thank you for sharing this. I can't give medical advice by message. For any health concern, please speak to your doctor. " Save this as Quick reply `/medical`. Do not add a booking link to it; send the booking link only if the person then asks about sessions (compliance G-3).
9. **Wellbeing language only**, as in emails: stress, calm, rest, sleep, emotional wellbeing. No promises of results.
10. **Languages:** English templates below. If the healer works in `{{LANGUAGES}}`, a Hindi (or other) version may be added for diaspora contacts who ask for it; the same rules apply.
11. **Business profile:** name `{{PRACTICE_NAME}}`; description "Online pranic healing sessions and group meditation for calm and emotional wellbeing. Complementary to medical care."; website `https://{{DOMAIN}}/`; email `hello@{{DOMAIN}}`.
12. **Greeting message (app setting, sent automatically to first-time chats):** "Hello, thank you for messaging {{PRACTICE_NAME}}. I'll reply within a day (I'm in India). Please don't send health or medical details here; I can't give medical advice by message. To book, visit {{DOMAIN}}/book/". Away message: same text, outside 09:00–21:00 IST.

## 2. Templates (5)

### W1 · `optin_welcome`

| Field | Value |
| --- | --- |
| Category | UTILITY (confirms an opt-in the user made) |
| Language | `en_GB` (duplicate as `en_US`) |
| When | Within 24 h of a new `WHATSAPP_OPTIN` true (from `S-whatsapp`, new this week) |
| Variables | `{{1}}` first name |

```
Hi {{1}}, this is {{HEALER_FIRST_NAME}} from {{PRACTICE_NAME}}. Thank you for choosing WhatsApp updates.

I'll only send meditation dates, your booking reminders and the odd practice, never more than 4 messages a month. Please save this number so the updates reach you.

One thing to know: I can't give medical advice by message, so please keep health details for your doctor or our sessions.
```
Footer: `Reply STOP to stop these messages.`
Buttons: Quick reply `OK, saved` · Quick reply `STOP`

### W2 · `meditation_reminder`

| Field | Value |
| --- | --- |
| Category | UTILITY (reminder for an event the user registered for) |
| Language | `en_GB` / `en_US` |
| When | 24 h before each free meditation, to registrants with `WHATSAPP_OPTIN` true (`S-meditation-<yyyy-mm>` ∩ `S-whatsapp`) |
| Variables | `{{1}}` first name, `{{2}}` date, `{{3}}` UK time, `{{4}}` US Eastern time, `{{5}}` US Pacific time, `{{6}}` India time, `{{7}}` Meet link |

```
Hi {{1}}, a reminder that our free group meditation is tomorrow, {{2}}.

UK: {{3}}
US Eastern: {{4}}
US Pacific: {{5}}
India: {{6}}

Join here: {{7}}
Cameras optional. Find a quiet seat and join a couple of minutes early.
```
Footer: `Reply STOP to stop these messages.`
Times: from the time table in `../email/meditation-registration.md` §0.

### W3 · `session_reminder`

| Field | Value |
| --- | --- |
| Category | UTILITY (booking reminder) |
| Language | `en_GB` / `en_US` |
| When | 24 h before a booked discovery call, paid session or programme session, only if the client has `WHATSAPP_OPTIN` true |
| Variables | `{{1}}` first name, `{{2}}` session type, `{{3}}` date and time in the client's time zone (copy from Cal.com), `{{4}}` video link |

```
Hi {{1}}, a reminder of your {{2}} with {{HEALER_FIRST_NAME}}: {{3}}.

Video link: {{4}}
Need to change it? Please use the reschedule link in your email invite, at least 24 hours before.
```
Footer: `{{PRACTICE_NAME}} · complementary to medical care`

### W4 · `monthly_meditation_invite`

| Field | Value |
| --- | --- |
| Category | MARKETING |
| Language | `en_GB` / `en_US` |
| When | Once a month, about 7 days before the event, to each time-zone broadcast list. **Interim rule (compliance G-1):** until the website's WhatsApp opt-in label is changed to mention monthly meditation invitations, send W4 **only** to people who opted in by message under rule 2 (they agreed to invitations in the chat). Website opt-ins get only the utility messages W1, W2, W3, W5 until then. Keep a separate broadcast list per zone named `<zone> – invitations` for message opt-ins. |
| Variables | `{{1}}` first name, `{{2}}` date, `{{3}}` time in that list's zone (e.g. "3:00 pm UK") |

```
Hi {{1}}, our free online group meditation is on {{2}} at {{3}}.

Forty-five minutes of guided calm, open to everyone, no experience needed. Friends and family are welcome to register too.

Register here: https://{{DOMAIN}}/free-meditation/?utm_source=whatsapp&utm_medium=community&utm_campaign=<yyyy-mm>-meditation
```
Footer: `Reply STOP to stop these messages.`
Buttons: URL button `Register` → the link above · Quick reply `Stop promotions` (Meta requires an opt-out on marketing templates)

### W5 · `member_weekly_reminder`

| Field | Value |
| --- | --- |
| Category | UTILITY (service for paying members) |
| Language | `en_GB` / `en_US` |
| When | 2 h before the weekly group healing, to a broadcast list of members with `WHATSAPP_OPTIN` true |
| Variables | `{{1}}` time in the member's zone, `{{2}}` members' Meet link |

```
Group healing starts at {{1}} today.

Join here: {{2}}
Can't make it live? Sit quietly at the same time if you can. See you there.
```
Footer: `Reply STOP to stop these messages.`

Not templates (send as normal one-to-one replies): the `/medical` quick reply in rule 8, booking links when someone asks, and referral details (`../referral/programme.md`).
