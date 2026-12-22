# Compliance review 01 — claims, trademarks, privacy, consent (WP6, round 1)

Reviewer: compliance-reviewer · Date: 2026-12-22 · Scope: round 1 as briefed by the PM.
**Not legal advice.** I am not a lawyer. This is an advertising-standards and privacy screen against the charter, the plan's regulation section, UK CAP Code / ASA guidance on healing therapies, FTC and US state disclosure laws (MN 146A, CO 6-1-724), Google/Meta ad policies, UK GDPR / GDPR and PECR. The one-time legal review in `docs/02` §2 still has to sign off the items marked "legal review".

## Verdict: GO WITH FIXES (not yet go)

Nothing goes live (ads stay Paused, no GTM container is published, no paid booking is taken) until the **3 blockers** are closed. The claims work is strong: across the site, ads, emails and WhatsApp copy the banned-term check finds nothing outside negations and negative keywords, there are no testimonials, and every trademark phrase is a token with a `founder_confirm` note. What is left is mostly privacy plumbing, plus a handful of implied-outcome lines.

| Area | Verdict | Blockers | Major | Minor |
| --- | --- | --- | --- | --- |
| A. Health and outcome claims, site content (pages, offers, FAQs, events) | PASS with fixes | 0 | 1 | 12 |
| B. Blog (seo-specialist) | PASS with fixes | 0 | 1 | 5 |
| C. Paid ads (copy, keywords, prices) | PASS, conditional on IIS Gate 0 | 0 | 1 | 0 |
| D. Trademarks (MCKS attribution, Twin Hearts, courses) | PASS, conditional on IIS confirmation | 0 | (C-1) | 0 |
| E. Testimonials and endorsements | PASS | 0 | 0 | 0 |
| F. Email (sender identity, unsubscribe, consent) | PASS with fixes | 0 | 2 | 3 |
| G. WhatsApp and referral | PASS with fixes | 0 | 2 | 1 |
| H. Privacy policy, intake data, terms, US disclosure | **FAIL** | 2 | 2 | 3 |
| I. Consent mechanism (source + built `dist`) | PASS in code; **FAIL** on the planned GTM configuration | 1 | 0 | 4 |
| **Total** | | **3** | **9** | **28** |

### Blockers by owner

| # | Owner | Blocker |
| --- | --- | --- |
| H-1 | crm-automation-specialist | No specification exists for the Tally intake form: no explicit consent for health data, no US-disclosure acknowledgement |
| H-2 | PM + founder decision, then brand-copywriter (privacy.md wording) | UK GDPR Art. 27 representative not appointed or named |
| I-1 | paid-growth-analyst (GTM, `marketing/analytics/tracking-plan.md`), PM decision | Consent Mode **advanced** for GB/EEA/CH: rejected (see the PM decision section below) |

## PM decision: Consent Mode v2 advanced — REJECTED for GB/EEA/CH, CONFIRMED for everywhere else

The rationale in `pm/STATUS.md:31` ("compliant because nothing is stored before consent") tests the wrong thing. PECR reg. 6, and ePrivacy Art. 5(3) in the EEA, cover *gaining access to* information on the device as well as storing it. In advanced mode, gtag runs before consent: it reads the user agent, screen size, language and page URL and sends them, with the IP address, to Google as "cookieless pings". The ICO's 2025 guidance on storage and access technologies and EDPB Guidelines 2/2023 both treat that kind of pixel or ping as in scope, so for UK/EEA visitors it needs consent. Advanced mode would also make `privacy.md:88` untrue ("start with analytics and marketing switched off until they choose"). The benefit is close to zero here. Google's consent-mode conversion modelling needs roughly 700 ad clicks per 7 days per country, and GA4 behavioural modelling needs about 1,000 denied-consent events a day. At a UK spend of about $250 a month (about 200 clicks) neither threshold will be met, so we would carry the risk for modelled data we never get. The fix is the "basic-mode switch" already written in `marketing/analytics/tracking-plan.md:21`. On every Google tag, set Additional consent checks: require `analytics_storage` (GA4) or `ad_storage` (Ads). Also set `ads_data_redaction: true` and `url_passthrough: false`. Because the US default stays `granted`, this gives basic behaviour in GB/EEA/CH and unchanged measurement in the US. The GTM loader still runs before consent so it can manage consent. That is common practice but not risk-free, so put it on the legal-review list. The UK Data (Use and Access) Act 2025 analytics exemption may later allow first-party GA4 statistics with an opt-out once it is in force. It will never cover Google Ads conversion pings.

## Findings

Severity: **blocker** = fix before anything goes live; **major** = fix before ads are enabled; **minor** = fix before or soon after launch. All paths are relative to `ventures/pranic-healing/`.

### A. Site content — pages, offers, FAQs, events (owner: brand-copywriter)

| ID | File:line | Quote | Rule | Sev | Exact fix wording |
| --- | --- | --- | --- | --- | --- |
| A-1 | `site/src/content/pages/home.md:9` | `h1: "Calm, clarity and better sleep — from wherever you are"` | Charter #1; CAP 12.1 / ASA healing-therapies guidance (an objective physiological outcome promised in the headline); Google Misrepresentation | major | `h1: "Space for calm, clarity and rest — from wherever you are"` |
| A-2 | `site/src/content/pages/home.md:22` | "Clear the mental clutter so you can focus and make decisions with confidence." | CAP 3.1/3.7 (outcome stated as certain) | minor | "Space to clear mental clutter, so focusing and deciding can feel easier." |
| A-3 | `site/src/content/pages/home.md:36` | "Clients in the US and UK book online for one simple reason" | Charter #3 (an unverified client base); CAP 3.7 | minor | "Booking is online and simple: the same calm, experienced healer every session, at a time that works in your time zone." |
| A-4 | `site/src/content/pages/home.md:38` | `heading: "Why clients choose us"` | Charter #3 / CAP 3.7 (implies an existing client base) | minor | `heading: "Why book with us"` |
| A-5 | `site/src/content/faqs/is-it-religious.md:6`; `faqs/book-for-family.md:6` | "Many of our clients grew up with ideas like prana"; "Many clients book sessions for parents" | Charter #3 (client facts are founder inputs) | minor | is-it-religious: "Some people grew up with ideas like prana and chakras; many others have never heard of them." · book-for-family: "Yes. You can book sessions for parents or relatives who live elsewhere." (Restore the originals only if the founder confirms them.) |
| A-6 | `site/src/content/pages/lp-pranic-healing-online.md:10` | "Pranic healing online, with a certified healer you can trust" | Charter #3 (a credential stated as fact before founder confirmation); CAP 3.7 | minor | Keep only once the founder confirms certification. Until then: `h1: "Pranic healing online, with a named healer in your time zone"` |
| A-7 | `site/src/content/pages/lp-stress-relief.md:27` | "let the session do the work" | CAP 3.1 (implies efficacy) | minor | "sit or lie down and simply rest. No touch, no travel." |
| A-8 | `site/src/content/pages/what-is-pranic-healing.md:17` and `:50`; `faqs/what-is-pranic-healing.md:6` | "a trained healer works with the energy field around your body … to help you feel calmer"; "sense areas … congested or depleted, then cleanse and re-energise them" | ASA: present unproven mechanisms as belief, not fact | minor | :17 "In pranic healing, a trained healer aims to work with the energy field around your body, sometimes called the aura, to help you feel calmer, lighter and more balanced." · :50 "…and that healers follow a set sequence: in the tradition, they first sense areas of the energy field described as congested or depleted, then cleanse and re-energise them." · FAQ: "During a session the healer aims to work with your energy field, without touching you, to help you feel calmer…" (`faqs/does-distance-work.md` already does this well: "In the tradition…") |
| A-9 | `site/src/content/offers/standard-session.md:15` | "Feel lighter and clearer after the session" | CAP 3.1/3.7 (promised outcome) | minor | "Space to feel lighter and clearer" |
| A-10 | `site/src/content/offers/workshop.md:15` | "Your team leaves calmer and more focused" | CAP 3.7 | minor | "Designed to help your team leave calmer and more focused" |
| A-11 | `site/src/content/offers/programme-calm-sleep.md:34` | "or tired in a way a weekend doesn't fix" | CAP 12.2 (persistent unexplained tiredness is a symptom that calls for medical advice) | minor | "or worn out by the end of a busy week" |
| A-12 | `site/src/content/offers/programme-clarity.md:2`, `:20` | `name: "Clarity and prosperity"`; "Feel more at ease about work and money" | FTC earnings-claim guidance; CAP 3.1 ("prosperity" on a paid product can read as a financial outcome) | minor | Founder decision. Either keep the name with the existing disclaimer (`:36`, `:68`) or rename it "Clarity and focus" (the slug change belongs to scope-architect). Change `:20` to "Feel steadier when facing work and money decisions". |
| A-13 | `site/src/content/offers/programme-meditation.md:13` | "A place in the monthly free group meditation" | CAP 3.1 / CPRs (a free-to-all item presented as a programme benefit) | minor | "Reminders for the free monthly group meditation (open to everyone)" |
| A-14 | `site/src/content/offers/membership.md:11` vs `pages/terms.md:76` | "Recordings of the guided meditation parts" vs "Sessions are not recorded unless we both agree in writing." | UK GDPR Art. 5(1)(a) transparency; the documents contradict each other | minor | terms.md:76 → "One-to-one sessions are not recorded unless we both agree in writing. In group sessions we may record only the healer's guided meditation; participants' video and audio are never recorded." The founder confirms recordings at all (`membership.md:24`). |
| A-15 | `site/src/content/faqs/safety-mental-health.md:6` | "contact your doctor, local emergency services or a crisis line straight away" | Good practice (safety) | minor | Append: "In the US you can call or text 988; in the UK, call 999 or Samaritans on 116 123." |

The tokens and `founder_confirm` notes are correct on all 12 files that use `{{MCKS_ATTRIBUTION}}` or `{{TWIN_HEARTS_NAME}}`. Every page that describes sessions, programmes or membership has `disclaimer_note`.

### B. Blog (owner: seo-specialist)

| ID | File:line | Quote | Rule | Sev | Exact fix wording |
| --- | --- | --- | --- | --- | --- |
| B-1 | `site/src/content/blog/pranic-healing-vs-reiki.md:74` | "The calm and sleep reset is the most popular starting point for people who come from reiki." | Charter #3 (invented client data before launch); CAP 3.7 substantiation | major | "The [calm and sleep reset](/programmes/calm-and-sleep/) is a natural starting point if you are coming from reiki." |
| B-2 | `site/src/content/blog/how-to-calm-your-mind-before-sleep.md:16` | "Most people notice they settle a little more easily within a week or two" | Charter #1 (speed claim); CAP 3.7 | minor | "Give it a week or two of most nights before you judge it. Repetition is what helps: the same few steps, at roughly the same time, tell your body the day is over." |
| B-3 | `site/src/content/blog/how-does-distance-healing-work.md:85`, `:101` | "so the session keeps working for you in daily life"; "Small shifts — falling asleep a little more easily, reacting a little less sharply — are often more telling" | CAP 12.1 / 3.1 (implies a continuing effect and a sleep outcome) | minor | :85 "…so you can carry some of that calm into daily life." · :101 "Small shifts, such as feeling a little more settled or reacting a little less sharply, are often more telling than anything you feel in the moment." |
| B-4 | `site/src/content/blog/how-does-distance-healing-work.md:89` | "Many regular clients like this format" | Charter #3 | minor | "Some people prefer this format because it fits around a busy evening." |
| B-5 | `site/src/content/blog/pranic-healing-uk-online-sessions.md:44`, `:62` | "This is the group that has grown fastest"; "nothing important is lost by working through a screen" | CAP 3.7 (an unsubstantiated market claim and an implied claim of equal efficacy) | minor | :44 "…booked through a website. This option removes travel and location from the decision." · :62 "And because the session is no-touch, it adapts naturally to a screen." |
| B-6 | `site/src/content/blog/pranic-healing-vs-reiki.md:70` | "it matters if you want results that build over time" | CAP 3.1 (implies results) | minor | "it matters if you want a practice that builds over time." |

The evidence sections (`how-does-distance-healing-work.md:52`, `pranic-healing-vs-reiki.md:78`) are a model of honest positioning. Keep them.

### C/D. Paid ads and trademarks (owner: paid-growth-analyst)

| ID | File:line | Quote | Rule | Sev | Exact fix wording |
| --- | --- | --- | --- | --- | --- |
| C-1 | `marketing/paid/google-ads-build.md:142,143,154` (US) and `:230,231,242` (UK); `google-ads-editor.csv:84`, `:293` (RSA rows) | Headlines "Pranic Healing Online", "Book a Pranic Healing Session", "Gentle Pranic Healing Sessions" | Charter #2; IIS marks; Google Ads trademark policy (the owner can restrict a term in ad text); `voice-guide.md` §5 says lower case | major (conditional) | Until IIS confirms at Gate 0, use sentence case so the phrase reads as a description: "Online pranic healing", "Book a pranic healing session", "Gentle pranic healing sessions" (lengths unchanged, ≤ 30). Keep the energy-healing fallback set in `ads-policy-notes.md` §3. Re-run `check_ads.py`. |

Everything else in the ads passes. Prices exactly match the charter ($45/£35, $85/£65, $450/£350, $25/£20). No conditions, credentials, speed claims or testimonials appear. "Support Alongside Medical Care" is in every ad group. Remarketing, Customer Match and auto-created assets are off. Medical terms appear only as campaign negatives (exempt). Optional: pin "Support Alongside Medical Care" to position 3 (`google-ads-build.md:132`). I recommend it for the UK campaigns.

Trademarks: the method attribution appears only as `{{MCKS_ATTRIBUTION}}`, and Twin Hearts only as `{{TWIN_HEARTS_NAME}}`. Neither phrase is ever typed out in copy (the grep found it typed only in negatives and in rule notes). No course is offered. Course, teacher and certification searches are negated. "Pranic healing" is not used as the practice name. Status: conditional pass, pending IIS confirmation of the attribution wording, the Twin Hearts naming and descriptive use in ads.

### E. Testimonials

`site/src/content/testimonials/` contains only `_README.md`, which is excluded from the loader. The home page testimonials block (`home.md:43`) does not render in the built `dist/index.html` ("What clients say" is absent). The referral share text (`marketing/referral/programme.md:124-125`) carries a material-connection disclosure, and `terms.md` §10.8 asks referrers to disclose and to describe no health results. PASS.

### F. Email (owner: crm-automation-specialist)

The sender is set as "`{{HEALER_FIRST_NAME}}` at `{{PRACTICE_NAME}}`" with `hello@{{DOMAIN}}` (`crm/brevo-setup.md:21`). The postal address is in footers T and M. Marketing emails carry `{{ unsubscribe }}`, a consent reason line and the `MARKETING_OPTIN` filter. Double opt-in, the one-click List-Unsubscribe header and sunset rules are in place.

| ID | File:line | Quote | Rule | Sev | Exact fix wording |
| --- | --- | --- | --- | --- | --- |
| F-1 | `marketing/email/audio-nurture.md:82`, `:84` | "a heaviness in the chest after a hard conversation"; "Sessions focus on clearing and calming it, and the daily practice keeps it from building up again." | Charter #1 (a body symptom; chest heaviness is a medical red flag); CAP 12.1/12.2; implied preventive claim | major | :82 "…the day replaying at 11 pm, the tension that lingers after a hard conversation." · :84 "In pranic healing this is described as energy that has been stirred up and not yet settled. Sessions aim to help it settle, and the daily practice gives you a simple way to keep coming back to calm." |
| F-2 | `marketing/email/post-discovery.md:158`, `:177`, `:181` | PD1 typed "Transactional" but adds an upsell: "Prefer to start smaller? An intro session (30 minutes, £35/$45) is a good first step." It has Footer T and no unsubscribe | PECR reg. 22 (soft opt-in needs an opt-out in every message); CAN-SPAM (commercial content needs an opt-out); ICO direct-marketing guidance | major | Delete the `:177` paragraph so PD1 carries only the recap and the programme the client asked about, **and** add under the signature: "Don't want follow-up emails? Unsubscribe: {{ unsubscribe }}" |
| F-3 | `marketing/email/post-discovery.md:205` | "building your own routine so the calm lasts beyond our sessions" | CAP 3.1 (implied lasting effect) | minor | "building your own routine so you can keep returning to calm beyond our sessions." |
| F-4 | `marketing/email/member-onboarding.md:126` | "sleep that won't settle" | Charter #1 (borders on insomnia) | minor | "evenings that won't settle" |
| F-5 | `marketing/email/member-onboarding.md:30` | "the healing is still sent to all members" | ASA (mechanism stated as fact) | minor | "in this tradition the group healing is offered to all members, whether or not you join live." |

### G. WhatsApp and referral (owners: crm-automation-specialist; web-developer for the form label)

| ID | File:line | Quote | Rule | Sev | Exact fix wording |
| --- | --- | --- | --- | --- | --- |
| G-1 | `site/src/components/LeadForm.astro:76` vs `marketing/whatsapp/templates.md:82-99` (W4, category MARKETING) | Opt-in label "Send me reminders on WhatsApp (optional)." but W4 sends monthly promotional invitations | UK GDPR Art. 4(11)/7 (consent must be specific); PECR reg. 22; WhatsApp Business opt-in policy | major | web-developer: change the label to "Send me reminders and monthly meditation invitations on WhatsApp (optional, at most 4 a month; reply STOP any time)." Until that ships, crm must send W4 only to people who opted in by message under rule 2. |
| G-2 | `marketing/referral/programme.md:74` and `:22` (Cal.com booking question) | "Two people you referred have now begun their sessions with me." | UK GDPR Art. 5(1)(a), 6, 13 (the referee's client status is disclosed to a third party without notice); `about.md:27` promises "I won't share anything you tell me without your permission" | major | :22 question text: "Referral code or the name of the person who referred you (optional). If you add one, we'll let them know only that a referral has qualified, never any details about you or your sessions." · :74 "Two of your referrals have now qualified. Thank you." · brand-copywriter adds to `privacy.md` §2: "**Referrals:** if you give a referral code, we tell the referrer only that a referral has qualified for their thank-you session." |
| G-3 | `marketing/whatsapp/templates.md:15` (rule 8 `/medical` reply) | "…If you'd like to talk about how a wellbeing session might support you alongside your medical care, you can book a free 15-minute call here: …" | CAP 12.2 spirit (a sales link sent in reply to a disclosed health concern) | minor | End the reply after "please speak to your doctor." Send the booking link only if the person then asks about sessions. |

### H. Privacy, intake, terms, US disclosure

| ID | File:line | Quote / gap | Rule | Sev | Owner | Exact fix wording |
| --- | --- | --- | --- | --- | --- | --- |
| H-1 | `marketing/crm/brevo-setup.md:14` (the only Tally mention); no intake spec in the repo | The intake form is named but not specified. `privacy.md:45` promises explicit consent "given on the intake form" and `disclaimer.md:41` promises a US acknowledgement, but nothing defines either | UK GDPR Art. 9(2)(a), 7; Charter #6; plan "Baseline safeguards"; MN 146A.11 / CO 6-1-724 signed acknowledgement | **blocker** | crm-automation-specialist | Add `marketing/crm/intake-form.md` specifying the Tally fields, including two separate, unticked, required checkboxes: (1) "I agree that {{PRACTICE_NAME}} may use the health information I give in this form, and session notes, only to provide my sessions safely. I can withdraw this consent at any time by emailing {{CONTACT_EMAIL}}." (2) "I have read the [wellbeing disclaimer](/disclaimer/) and understand that sessions complement, never replace, medical care." Plus, for US clients: "I have received and read the written disclosure for US clients." Also: a privacy-policy link, Tally EU storage, no health fields passed to Brevo/Make, export to Google Drive only. |
| H-2 | `site/src/content/pages/privacy.md:12` (founder_confirm), `:17` | No UK representative named | UK GDPR Art. 27 (an India-based controller regularly processing UK residents' health data is unlikely to qualify for the "occasional" exemption); Art. 13(1)(a) | **blocker** (legal review may downgrade) | PM/founder → brand-copywriter | Appoint a UK Art. 27 representative (typical cost about £100–300 a year; outside the $150/month tool cap, so PM to budget it). Then add to §1: "Our UK representative under Article 27 UK GDPR is {{UK_REP_NAME}}, {{UK_REP_ADDRESS}}, {{UK_REP_EMAIL}}." The EU is not a target market. Revisit an EU representative before any EU targeting. |
| H-3 | `site/src/content/pages/disclaimer.md:44-47` | The US disclosure lacks fees, records access and the state regulator's contact details | MN 146A.11 (client bill of rights; statement of credentials); CO 6-1-724 | major (legal review) | brand-copywriter | Add bullets: "**Fees:** current prices are shown at /sessions/ and /programmes/ before you book; you will be told the fee before any service." · "**Records:** you may request a copy of your intake form and session notes." · "**Minnesota:** THE STATE OF MINNESOTA HAS NOT ADOPTED ANY EDUCATIONAL AND TRAINING STANDARDS FOR UNLICENSED COMPLEMENTARY AND ALTERNATIVE HEALTH CARE PRACTITIONERS. THIS STATEMENT OF CREDENTIALS IS FOR INFORMATION PURPOSES ONLY. Complaints: Office of Unlicensed Complementary and Alternative Health Care Practice, {{MN_OUCAHCP_ADDRESS}}, {{MN_OUCAHCP_PHONE}}." The legal reviewer confirms the exact statutory text. |
| H-4 | `site/src/content/pages/terms.md:59` (§9) vs `:36-37` (§5) | The 14-day cancellation right is stated, but the 24-hour no-refund rule overrides it without saying how they interact | Consumer Contracts Regs 2013 regs 29–36 (express request needed to start within 14 days; full refund if nothing has been delivered) | major (legal review) | brand-copywriter; crm for the Cal.com checkbox | Replace §9 with: "If you are a consumer in the UK or EU, you can cancel within 14 days of buying for a full refund of any sessions not yet delivered. If you book a session to take place within those 14 days, you ask us to provide it early; once it has been delivered you lose the right to cancel that session, and for a programme we deduct the sessions already delivered. This does not affect your other legal rights." Add a required Cal.com/PayPal checkbox: "I ask for my session to take place within the 14-day cancellation period and understand I lose the right to cancel once it has been delivered." (The legal reviewer decides whether the "leisure services on a specific date" exemption applies instead.) |
| H-5 | `site/src/content/pages/privacy.md:66`; `site/src/components/ConsentBanner.astro:11` | "Anonymous usage recordings" (Clarity); "anonymous visit statistics (Google Analytics)" | UK GDPR Art. 12–13 accuracy (the IDs are pseudonymous, not anonymous) | minor | brand-copywriter; web-developer | privacy:66 "Session recordings linked to a pseudonymous cookie ID…" · banner:11 "visit statistics using pseudonymous cookie IDs (Google Analytics)" |
| H-6 | `site/src/content/pages/privacy.md:94-95` | `ph_attr` and booking markers classed as "Necessary" | PECR reg. 6 (attribution and dedupe for analytics are not strictly necessary) | minor (legal review) | web-developer; brand-copywriter | Either gate UTM/landing/referrer capture behind analytics consent in GB/EEA/CH, or keep it as is and record in privacy §7: "Category: Analytics (statistical, first-party; you can object via Cookie settings)", relying on the DUAA 2025 statistical exemption once it is in force. |
| H-7 | `site/src/components/LeadForm.astro:78-79` | "Email me occasional news and meditation invitations"; "We use your details only to send what you asked for." | GDPR Art. 7 (specific consent; the marketing emails sell sessions); Art. 13 (hidden attribution fields) | minor | web-developer | :78 "Email me calm practices, meditation invitations and news about sessions and programmes (optional; unsubscribe any time)." · :79 "We use your details to send what you asked for and to see which channels bring visitors. See our privacy policy. Please do not share medical details here." |

The processor list was checked against `docs/02` §2. `privacy.md:57-67` lists every tool that touches personal data: Cloudflare, Brevo, Cal.com, PayPal, Razorpay, Tally, Google Workspace, Make.com, GTM/GA4/Ads, Clarity and WhatsApp. Meta Pixel is noted as not used, and Zoom is flagged in `founder_confirm`. Canva, the registrar and Search Console process no visitor personal data. PASS. Lawful bases, retention, rights, transfers, the 18+ rule and a cookie table matching `05` §1 are all present.

### I. Consent mechanism (owners: web-developer; paid-growth-analyst for GTM)

Checks in `site/src` and the built `site/dist` (31 HTML files built from real content at 07:54):
- `Layout.astro:36-38` (defaults) and `:62-63` (tag order): the inline `gtag('consent','default',…)` with denied defaults for GB + 30 EEA + CH and `wait_for_update:500` comes before the GTM snippet. The region list was verified at 32 codes. The stored choice is re-applied before GTM loads.
- `dist`: 31/31 pages contain the consent default, a Reject button and the "Cookie settings" re-open link. 0 pages emit GTM, because `GTM_ID` is empty (`config/analytics.ts:4`). The rule "empty ID → no GTM script" holds.
- The banner buttons Accept all / Reject all / Settings all use `btn btn-ghost` (equal weight). The banner is shown when no valid choice is stored, and "Cookie settings" is present on landing pages too.
- Clarity and Meta load only with the right consent and feature flag (`lib/analytics.ts:57-58`). gclid is stored only with marketing consent (`:126`).

| ID | File:line | Issue | Rule | Sev | Exact fix |
| --- | --- | --- | --- | --- | --- |
| I-1 | `marketing/analytics/tracking-plan.md:7-16`; `pm/STATUS.md:31` | Consent Mode advanced in GB/EEA/CH | PECR reg. 6; ePrivacy 5(3); `privacy.md:88` would become inaccurate | **blocker** | Apply `tracking-plan.md:21` (require `analytics_storage` on GA4 tags and `ad_storage` on Ads tags), set `ads_data_redaction: true` and `url_passthrough: false`, and rename §1 to "Consent Mode v2: basic in GB/EEA/CH, advanced elsewhere". |
| I-2 | `site/src/layouts/Layout.astro:83` | GTM `<noscript>` iframe loads for no-JS visitors, where no consent default can run | PECR reg. 6 | minor | Remove the `<noscript>` GTM iframe. |
| I-3 | `site/src/components/ConsentBanner.astro:6` | Link `/privacy/#cookies`, but the built anchor is `id="7-cookies-and-similar-technologies"` | Transparency (broken link to the cookie information) | minor | Change the href to `/privacy/#7-cookies-and-similar-technologies` (or the brand-copywriter adds an explicit `{#cookies}` anchor). |
| I-4 | `site/src/layouts/Layout.astro:37` | `ad_personalization: 'granted'` by default outside GB/EEA/CH, although no audiences are allowed (`ads-policy-notes.md` §1) and `privacy.md:69` says there is no cross-context advertising | Consistency; Google personalised-ads health policy | minor | Default `ad_personalization: 'denied'` in every region (it is updated only on an explicit Marketing opt-in), or keep it as is and confirm that GA4 Google signals and ads personalisation are off. |
| I-5 | `site/src/lib/analytics.ts:55-59` | Clarity, once loaded, is not stopped when consent is withdrawn | GDPR Art. 7(3) | minor | On withdrawal call `window.clarity?.('consent', false)` (or reload the page). |

**Deferred to QA (WP7). Run these with a test container: `GTM_ID='GTM-TEST123'` then `npm run build`.**
1. For every `dist/**/*.html`, the byte offset of `gtag('consent','default'` is lower than that of `googletagmanager.com/gtm.js`, and both are inside `<head>`. The script I used: `for f in $(find dist -name '*.html'); do c=$(grep -bo "gtag('consent','default'" $f|head -1|cut -d: -f1); g=$(grep -bo 'googletagmanager.com/gtm.js' $f|head -1|cut -d: -f1); [ -n "$c" ] && [ -n "$g" ] && [ $c -lt $g ] || echo FAIL $f; done`
2. No `ns.html` noscript iframe remains (after I-2).
3. In Tag Assistant with a GB VPN and no choice made: no `_ga` or `_gcl_*` cookies, and no `collect` or `googleads` requests (basic mode, after I-1). After "Reject all": still none. After "Accept all": cookies set and a `consent_update` dataLayer event.
4. Without a VPN (US): tags fire on load and the banner still shows.
5. Restore `GTM_ID=''` and confirm that no GTM is emitted.

## Banned-term check (re-run, `docs/03` §0 regex)

Scope: `site/src/content marketing/paid marketing/email marketing/whatsapp marketing/referral marketing/brand`. Results, all exempt:

```
site/src/content/faqs/safety-is-it-safe.md:6          (category: safety) "Pranic healing is not a medical treatment…"  — negation
site/src/content/faqs/safety-mental-health.md:6       (category: safety) "do not treat mental health conditions"         — negation
site/src/content/faqs/safety-medical-care.md:6        (category: safety) "does not diagnose, treat or cure…"             — negation
site/src/content/pages/disclaimer.md:19,21,25,37,48   exempt file, negations
site/src/content/pages/terms.md:21                    exempt file, "They do not diagnose, treat or cure…"
marketing/paid/google-ads-build.md:121,341            negative-keyword list and validator output (exempt)
marketing/paid/google-ads-editor.csv:44-54,148-158,253-263,357-367   "Campaign Negative Phrase" rows only (44 rows, exempt)
marketing/paid/build_ads.py:80-81, check_ads.py:27-28 the banned list and regex in tooling (not copy)
```

Ad copy, positive keywords, all 4 blog posts, offers, events, non-legal pages, all 7 email files, WhatsApp, referral and brand files: **0 hits**. `grep -rnE "[\$£€][0-9]" site/src/content/{pages,offers,faqs,events}`: 0 hits. Typed prices in ads and emails are charter values only ($75 per session = $450/6, from the plan).

## Files reviewed (criterion 1)

- `site/src/content/pages/` (23): about, blog, book, contact, disclaimer, faq, free-meditation, home, lp-pranic-healing-online, lp-stress-relief, membership, not-found, privacy, programmes, sessions, terms, thank-you-booking, thank-you-contact, thank-you-download, thank-you-meditation, thank-you-purchase, what-is-pranic-healing, workshops.
- `site/src/content/offers/` (9): discovery-call, intro-session, standard-session, membership, programme-calm-sleep, programme-clarity, programme-meditation, programme-relationships, workshop.
- `site/src/content/faqs/` (21): all files. `events/` (3): 2027-01-10, 2027-02-07, 2027-03-07. `testimonials/_README.md`.
- `site/src/content/blog/` (4): how-does-distance-healing-work, how-to-calm-your-mind-before-sleep, pranic-healing-uk-online-sessions, pranic-healing-vs-reiki.
- `marketing/paid/`: google-ads-build.md, google-ads-editor.csv (RSA rows, sitelinks and negatives checked by grep; prices audited), ads-policy-notes.md. The scripts were read only for the banned-term list.
- `marketing/email/` (7): audio-nurture, meditation-registration, member-onboarding, post-discovery, post-intro, win-back, workshop-follow-up. Read for context: `marketing/crm/brevo-setup.md` §1, §7, §8.
- `marketing/whatsapp/templates.md`; `marketing/referral/programme.md`; `marketing/brand/voice-guide.md`, `marketing/brand/messaging.md`.
- Code: `site/src/layouts/Layout.astro`, `components/ConsentBanner.astro`, `components/LeadForm.astro`, `lib/analytics.ts`, `config/analytics.ts`; built `site/dist/**/*.html` (31 files).

Additional minor issue (brand-copywriter): `marketing/brand/messaging.md:15` says "most people go on to a six-week programme". That is unsubstantiated (Charter #3, CAP 3.7). Use: "…and if it suits you, a six-week programme with a short daily practice."

## Placeholders this review depends on

`{{HEALER_NAME}}`, `{{HEALER_FIRST_NAME}}`, `{{PRACTICE_NAME}}`, `{{CERT_LEVEL}}`, `{{CERT_BODY}}`, `{{YEARS_PRACTICE}}`, `{{LANGUAGES}}`, `{{BASE_CITY}}`, `{{BUSINESS_LEGAL_NAME}}`, `{{BUSINESS_ADDRESS}}`, `{{CONTACT_EMAIL}}`, `{{WHATSAPP_NUMBER}}`, `{{MCKS_ATTRIBUTION}}`, `{{TWIN_HEARTS_NAME}}`, `{{AUDIO_TITLE}}`, `{{DOMAIN}}`. New in this review: `{{UK_REP_NAME}}`, `{{UK_REP_ADDRESS}}`, `{{UK_REP_EMAIL}}`, `{{MN_OUCAHCP_ADDRESS}}`, `{{MN_OUCAHCP_PHONE}}`. Founder and IIS confirmations needed: the attribution wording, Twin Hearts naming, descriptive "pranic healing" in ads, the certification claim, membership recordings, and the programme name "Clarity and prosperity".

## Re-review

Round 2 should re-check every blocker and major fix, run the QA consent checks against a test GTM build, and look at the Tally intake form once it is specified.
