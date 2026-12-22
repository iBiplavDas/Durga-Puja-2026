# Intake form (Tally) specification

Owner: crm-automation-specialist. Closes compliance finding H-1 (`pm/reviews/compliance-01.md`). This form gathers the explicit consent that `site/src/content/pages/privacy.md` (lawful basis table) and `disclaimer.md` ("Intake form and your responsibility", "Disclosure for clients in the United States") say is "given on the intake form".
Linked from: BK2 and BK3 (`../email/post-discovery.md`) and PO1/PO2 (`../email/post-intro.md`) as `[TALLY_INTAKE_URL]`; the Cal.com confirmation for paid event types; setup steps in `brevo-setup.md` §0 and `automations.md` §3.

## 1. Where the data lives (rules)

| Rule | Setting |
| --- | --- |
| Storage | **Tally Free, EU storage** (Tally hosts in the EU, Belgium, as listed in `privacy.md`). Do not move the form to another tool without updating the privacy policy. |
| Account | Tally account created with `hello@{{DOMAIN}}`, two-step verification on. Only the healer has access. |
| **No health data to Brevo or Make** | Tally → Integrations: **none** connected. No webhooks, no Make, no Brevo, no Zapier, no Google Sheets sync. Brevo and Make never receive any field from this form. Nothing in `automations.md` reads it. |
| **Export to Google Drive only** | Once a week (weekly routine), Tally → Submissions → Download CSV → save to the Google Drive folder `Clients/Intake (restricted)` in the Workspace account, shared with nobody. Delete the downloaded copy from the computer's Downloads folder. |
| Notifications | Tally → Settings → Email notifications: "Self email" **on but without answers** (subject "New intake form", no field contents). "Respondent email" (copy of answers) **off**, so health details never travel by email. |
| Partial submissions | Off (nothing is kept unless the person presses Submit). |
| Retention | 3 years after the client's last session, then delete in Tally and Drive (matches `privacy.md` retention table; founder/legal to confirm). |
| Withdrawal / deletion | If a client emails `{{CONTACT_EMAIL}}` to withdraw consent: delete their Tally submission and Drive rows within 30 days, stop sessions that depend on it, reply to confirm. |
| Branding | Form title "Before your session: intake form, {{PRACTICE_NAME}}". Tally branding removal is a paid feature; the free footer is acceptable. |

## 2. Fields (in order)

Prefill via URL hidden fields so clients don't retype: `[TALLY_INTAKE_URL]?email=<email>&name=<first name>` (Cal.com confirmation link variables). Hidden fields carry no health data.

| # | Field | Type | Required | Notes |
| --- | --- | --- | --- | --- |
| 0 | Intro text | Text block | — | "This short form helps me prepare your session safely. Your answers are private, seen only by me, and used only to provide your sessions. How we handle your information: [privacy policy](https://{{DOMAIN}}/privacy/)." |
| 1 | First name | Short text | yes | Prefilled |
| 2 | Email (the one you booked with) | Email | yes | Prefilled |
| 3 | Country where you live | Dropdown | yes | Drives the US block (#11) |
| 4 | US state | Dropdown | if #3 = United States | Needed for state disclosure rules |
| 5 | I am 18 or over | Checkbox | yes | Sessions are for adults (`terms.md`) |
| 6 | What would you most like support with? | Multiple choice: Stress and worry / Calm and sleep / Relationships and forgiveness / Clarity and direction / Meditation and spiritual practice / Something else | yes | Wellbeing areas only; no condition list |
| 7 | Tell me a little more, in your own words (optional) | Long text, 500 chars | no | |
| 8 | Is there anything about your health or medical care you'd like me to know, so I can keep the session comfortable and safe? (optional) | Long text, 500 chars | no | The only health field. Helper text: "You don't have to share anything you'd rather not." |
| 9 | Safety note | Text block | — | "If you have urgent or worrying symptoms, please contact your doctor or local emergency services now. Don't wait for your session. Please keep taking any medication as prescribed." |
| 10 | Consent checkboxes | see §3 | yes | Two separate checkboxes, both **unticked by default** |
| 11 | US written disclosure (shown only if #3 = United States) | Text block + checkbox | yes, if shown | see §3 |
| 12 | Submit button | "Send my intake form" | — | Thank-you screen: "Thank you. I'll read this before we meet. See you soon, {{HEALER_FIRST_NAME}}." |

## 3. Consent wording (exact, from compliance finding H-1)

Each is its **own** checkbox, unticked, required. No single "I agree to everything" box.

1. ☐ "I agree that {{PRACTICE_NAME}} may use the health information I give in this form, and session notes, only to provide my sessions safely. I can withdraw this consent at any time by emailing {{CONTACT_EMAIL}}."
2. ☐ "I have read the [wellbeing disclaimer](https://{{DOMAIN}}/disclaimer/) and understand that sessions complement, never replace, medical care."

US clients only (conditional logic: show when #3 = United States; required when shown). Show the text block first: "Please read the disclosure for clients in the United States before you continue: [Disclosure for US clients](https://{{DOMAIN}}/disclaimer/)."

3. ☐ "I have received and read the written disclosure for US clients."

Tally records the submission time, which serves as the dated acknowledgement. Legal reviewer to confirm whether any state (e.g. Minnesota, Colorado) needs a signature field; Tally Free offers a Signature block if so.

## 4. Before launch

1. Build the form, set §1 settings, test-submit as a UK and a US client; check the US block appears only for the US.
2. Confirm no integration is connected (Tally → Integrations shows none).
3. Put the live URL into BK2, BK3, PO1, PO2 and the Cal.com paid event confirmation as `[TALLY_INTAKE_URL]`.
4. Founder confirm: `{{PRACTICE_NAME}}`, `{{CONTACT_EMAIL}}`, `{{DOMAIN}}`, retention period, US signature requirement.
