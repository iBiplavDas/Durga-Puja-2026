# Compliance review 02 — delta review after the redesign (WP6, round 2)

Reviewer: compliance-reviewer · Date: 2026-12-22 · **Not legal advice.** I am not a lawyer. The rules are the same as in `compliance-01.md`: the charter, CAP Code / ASA, FTC and state disclosure laws, Google/Meta policies, UK GDPR / PECR.
Checked: current `site/src/**`, `marketing/**` and the built `site/dist` (31 pages, built 09:49). Rendered text was extracted from every page and grepped. Screenshots checked: `pm/reviews/screens/design-final-{home,lp-pranic,programme-calm-sleep}-1440.png`. The photos themselves were viewed. Not re-read: `marketing/cro/blueprint.md` §4 and `pm/reviews/design-02.md` (their customer-facing output was reviewed as rendered in `dist`).

## Verdict: GO WITH FIXES (1 new blocker)

| Area | Verdict | Blocker | Major | Minor |
| --- | --- | --- | --- | --- |
| 1. Round-1 blockers and majors | **All 12 closed** (3 blockers, 9 majors) | 0 | 0 | 3 R1 minors still open |
| 2. New/changed copy, infographics, trust claims | PASS with fixes | 0 | 1 | 3 |
| 3. Photos: licence, logos, implied person or outcome | **FAIL** | 1 | 1 | 1 |
| 4. Programme photo pairing | PASS (with conditions) | 0 | 0 | 0 |
| 5. seo-check T15 safety-FAQ negation | PASS (acceptable negation); tool fix | 0 | 0 | 1 |

## 1. Round-1 status (re-checked in source and `dist`)

| R1 ID | Status | Evidence |
| --- | --- | --- |
| H-1 intake consent (blocker) | closed | `marketing/crm/intake-form.md`: two separate unticked required checkboxes (:36, :42), withdrawal process (:17), US disclosure block (:37) |
| H-2 Art. 27 representative (blocker) | closed in copy; appointment still pending | `privacy.md:18` names `{{UK_REP_NAME}}`… The founder must appoint the representative before launch (placeholder list) |
| I-1 Consent Mode (blocker) | closed | `tracking-plan.md:7` "basic in GB/EEA/CH, advanced elsewhere", additional consent checks (:15), `ads_data_redaction`/`url_passthrough` (:42-43) |
| A-1 home h1 | closed | h1 is now "Space for calm, clarity and rest…" (dist) |
| B-1 "most popular" | closed | phrase gone from the reiki post |
| C-1 ad headline case | closed | `google-ads-build.md:142,143,154,230,231,242` now sentence case |
| F-1 chest symptom | closed | `audio-nurture.md` |
| F-2 PD1 unsubscribe | closed | `post-discovery.md:181` |
| G-1 WhatsApp label | closed | `LeadForm.astro:61` "…reminders and monthly meditation invitations…" |
| G-2 referral disclosure | closed | `referral/programme.md` new wording; `privacy.md:40` |
| H-3 US disclosure | closed (legal review on statutory text) | `disclaimer.md:51` MN statement; OUCAHCP tokens |
| H-4 14-day cancellation | closed | `terms.md:59`; checkbox rendered on the programme page (screenshot) |
| I-2, I-3, I-4, I-5 | closed | no `ns.html`; anchor fixed; `ad_personalization:'denied'` default (`Layout.astro:43`); Clarity withdrawal (`lib/analytics.ts:58`) |
| R1 minors, all others | closed | 25 quotes gone; 988/Samaritans added (`safety-mental-health.md:6`); recordings reconciled (`terms.md:76`) |

**Still open (R1 minors, web-developer / ui-designer):**
- `site/src/components/ConsentBanner.astro:11`: "anonymous visit statistics". Change to "visit statistics using pseudonymous cookie IDs (Google Analytics)".
- `site/src/components/LeadForm.astro:67`: "We use your details only to send what you asked for." Change to "We use your details to send what you asked for and to see which channels bring visitors. See our privacy policy. Please do not share medical details here."
- `site/src/components/LeadForm.astro:65`: change the marketing label to "Email me calm practices, meditation invitations and news about sessions and programmes (optional; unsubscribe any time)."

## 2. New and changed customer-facing text

Banned-term regex on the rendered text of every non-legal page: the only hits are the safety-FAQ negations (see §5). Superlative and urgency scan (popular, best, trusted by, limited, spots left, guarantee, risk-free): the only hit is the "Best first step" tag (acceptable, below).

| ID | File:line | Text | Rule | Sev | Owner | Exact fix |
| --- | --- | --- | --- | --- | --- | --- |
| N-3 | `site/src/components/PageView.astro:42-43` → `ui/TrustStrip.astro:10` | The default trust strip, including "**Free rescheduling up to 24 hours before**", renders on `/membership/` and `/workshops/` | CAP 3.1 / CPRs misleading action: `terms.md` §7 "Missed group sessions are not refunded or carried over" and §8 workshops "cancel free of charge up to 7 days before" | **major** | ui-designer | Add two variants to `TrustStrip.astro` SETS. `membership`: `Same healer every week` · `No minimum term` · `Cancel any time from PayPal` · `Pay by card or PayPal` · `Alongside your medical care`. `workshop`: `Online, in your team's time zone` · `No belief needed` · `Non-clinical wellbeing session` · `Invoice by PayPal` · `Cameras optional`. Map them in `PageView.astro:42-43`: `membership: 'membership'`, `workshops: 'workshop'`. |
| N-4 | `site/src/config/commerce.ts:11` (GBP `per_session: 58`) → ProgrammeValue, pricing cards, `{{PRICE:…:per_session}}` | "£58 a session" (£350 ÷ 6 = £58.33) | CAP 3.17-3.18 price accuracy | minor | web-developer | Set `per_session: 58.33` and format it to two decimals ("£58.33 a session"), or render it as "about £58 a session". USD $75 is exact. |
| N-5 | `site/src/components/infographics/TimeZones.astro:6-16` | Hard-coded session windows (UK 12:30–17:30 GMT; US ET 7:30–12:30 and 19:00–22:00) with GMT/EST labels only | Charter #3 (the healer's slots are a founder fact); CAP 3.1 (the windows shift by an hour from late March to October) | minor | ui-designer (+ founder confirm) | Change the note to: `'Example times in winter (GMT / EST). Exact slots show in your own time zone when you book.'` Add a `founder_confirm` line on the pages that render it. |
| N-6 | `content/pages/contact.md:9`, `thank-you-contact.md:5,10,16`, `workshops.md:25`, `thank-you-purchase.md:5,10,16` | "we'll reply within one working day", "within two working days", "Within one working day, {{HEALER_FIRST_NAME}} will email you" | CAP 3.1 (a firm promise from a solo healer); inconsistent with `terms.md:88` "We aim to reply within one working day" | minor | brand-copywriter | Use "usually" throughout, e.g. "We usually reply within one working day." / "We usually send a short proposal within two working days." / "Usually within one working day, {{HEALER_FIRST_NAME}} will email you…". Keep the existing `founder_confirm` notes. |

Checked and acceptable:
- "**No obligation**" (`home.md:17` risk line, discovery-call offer, `/book/`, `/programmes/`): true of a free call with nothing to buy (`post-discovery.md` BK1).
- "**Free rescheduling up to 24 hours before**" on home, sessions, what-is and the LP stress risk line (`lp-stress-relief.md:19`): matches `terms.md` §5.
- "**Cancel any time**" (`membership.md:18`, offer, pricing card): matches `terms.md` §7. Access runs to the end of the paid month, as the FAQ explains.
- "**Best first step**" tag (`offers/intro-session.md:19`): a recommendation among the practice's own offers, not a comparative or objective claim. Acceptable. "Recommended first step" would be safer if you want zero risk.
- Infographics: SessionSteps, AfterYouBook, OfferLadder, ProgrammeJourney and FourOutcomes are process and structure facts with no outcome claims. ProgrammeValue shows two factual totals ($510 vs $450, £390 vs £350) with no "save %" badge. Acceptable, because $85/£65 is the real standard price.
- Programme template heading "What people hope for": good framing for the outcome list. Keep it.
- "experienced healer" (home healer block): tied to `{{YEARS_PRACTICE}}`, so acceptable once the founder supplies the figure.

## 3. Photos

**Licences.** `marketing/design/image-credits.md` lists 17 photos, all under the Unsplash Licence. None come from `plus.unsplash.com`, and logo-bearing images were removed in design-02. I could not verify the Unsplash pages online (bot challenge). File metadata scan: no "premium", "Unsplash+" or stock-agency markers, only ICC colour-profile notices. The two Slaapwijsheid.nl (sleep brand) uploads show no readable product logo. Documentary PASS. **Minor (N-9, ui-designer):** save proof of licence for each file (a screenshot of each Unsplash page showing "Free to use under the Unsplash License", or the download records) in `marketing/design/licences/`. The Unsplash Licence includes no model releases, so never caption a photo as a client, the healer or a testimonial (the credits file already says this).

| ID | File:line | Issue | Rule | Sev | Owner | Exact fix |
| --- | --- | --- | --- | --- | --- | --- |
| N-1 (PM finding, **confirmed**) | `site/src/components/PageView.astro:55` (`healerCard={id === 'home'}`) → `site/src/components/Hero.astro:52-54` | The home hero overlays a chip reading `{{HEALER_NAME}}` / `{{CERT_LEVEL}}` on the stock photo `sofa-meditation.jpg` of a woman (visible in `design-final-home-1440.png`). Once the tokens resolve, it tells visitors that this woman is the named, certified healer | Charter #3 (the healer's photo is a founder fact; never invent one); CAP 3.1 / CPRs misleading; FTC Act s5 deception; Unsplash Licence (no implied endorsement by the person shown) | **blocker** | ui-designer | (a) `PageView.astro:55`: change to `healerCard={id === 'home' && heroPhoto === undefined && d.hero.image === 'healer-portrait'}`, or simply `healerCard={false}` until the founder supplies a licensed portrait. (b) `Hero.astro:52`: guard it so it can never sit on a stock photo: `{healerCard && hero.image === 'healer-portrait' && (`. (c) If the name needs to stay above the fold, put it in the copy column, not on the image: under the risk line add `<p class="hero-link">Your healer: <strong>{{HEALER_NAME}}</strong>, {{CERT_LEVEL}}</p>` (the subhead already names the healer, so this is optional). |
| N-2 | `site/src/content/pages/lp-pranic-healing-online.md:12` and `:72` (`image: diaspora-call`) → `site/src/assets/photos/index.ts:54,79` (`diaspora-care.jpg`) | The ad landing page hero puts the h1 "Pranic healing online, with a named healer…" beside a photo of an older woman with her **hands on a younger woman's head**. It reads as the healer giving a hands-on session, which contradicts "no touch" and the trust strip. The same photo repeats beside "Prana, chakras and a familiar practice" | CAP 3.1 (an implied person and implied method); Charter #3; Google Misrepresentation (a landing page inconsistent with "No-Touch" ad copy) | **major** | ui-designer | `photos/index.ts:54` and `:79`: map `diaspora-call` / `lp-pranic-healing-online` to a no-person or client-at-home image. Hero: `'session-setup'` (or `'sofa-rest'`). Split block at `:72`: `'family-grandmother'` (no head contact, reads as family, not a session). Keep `diaspora-care.jpg` out of the site, or use it only where no healer, session or method is mentioned. |

Other photos checked: no person is presented as the healer or a client, and no caption, badge or before/after pairing appears. The home healer block uses the monogram, not a photo (good). The About hero uses `window-light`, with no person (good).

## 4. Programme photo pairing (sleep photo on Calm and sleep)

Acceptable. `sleep-rest.jpg` on the Calm and sleep reset (hero, card, four-tracks) and `sleep-morning.jpg` on the LP stress hero are aspirational lifestyle images. Sleep and rest are allowed territory under charter rule 1. There is no caption, badge, number or before/after pairing. The outcomes are framed as "What people hope for", and the page carries the doctor referral ("If you are worried about your sleep or health, please speak to your doctor"). The same applies to couple-warmth (Relationships), journaling-window (Clarity) and meditation-marigold (Meditation). Conditions, all owned by ui-designer and paid-growth-analyst:
- Never add overlay text that ties a person photo to a result (e.g. "Sleep better in 6 weeks").
- Never pair a "tired" photo with a "rested" photo.
- Never use these photos as Google image assets or Meta creatives with outcome copy.
- Keep the alt text descriptive, as it is now.

## 5. seo-check T15 (home and /book/ flagged)

Confirmed **acceptable negation**. The flagged text is the `category: safety` FAQ `safety-medical-care` ("Pranic healing does not diagnose, treat or cure any medical condition…"). In `dist` it also renders on `/faq/`, `/lp/pranic-healing-online/` and `/lp/stress-relief/`. `safety-is-it-safe` ("Pranic healing is not a medical treatment…") renders on `/free-meditation/` and `/lp/pranic-healing-online/`. Both are exempt under `docs/03` §0 (safety FAQs, negation only). Showing them on landing pages helps with ASA and Google, so keep them.

Tool fix (**minor, N-11**):
- ui-designer: `site/src/components/FaqList.astro:9` → `<details data-faq-id={f.id} data-faq-category={f.data.category}>`
- seo-specialist: in `marketing/seo/seo-check.py`, have `Page.handle_starttag` (:31) set a skip flag on `<details data-faq-category="safety">` and clear it at the matching `</details>`, with `handle_data` (:52) ignoring text while the flag is set. T15 then stays strict for everything else.

## Placeholders still needed

The founder tokens from round 1, plus: a licensed healer portrait (`healer-portrait`, which N-1 needs), the actual UK representative appointment (`{{UK_REP_*}}`), confirmed weekly slot windows (N-5), and confirmed reply times (N-6).
