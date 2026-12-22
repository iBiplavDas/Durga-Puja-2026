# Ads policy notes — Google now, Meta later (WP4)

Owner: paid-growth-analyst. Not legal advice; the founder's one-time legal review (`02` §2) covers ads too. This file deliberately does not repeat the banned word list — it lives in `docs/03` §0 and is enforced on the ads by `check_ads.py`.

## 1. Google: health in personalised advertising

Google's personalised-advertising policy lists health (physical and mental, including wellbeing services positioned around personal hardship) as a sensitive category: advertisers may not build or target audiences on it. Because every page of this site is about stress, calm and emotional wellbeing, handle **all site visitors and all leads as a sensitive audience**:

| Do not | Do instead |
| --- | --- |
| Create remarketing / "website visitors" lists, YouTube or GA4 audiences for ads | Plain keyword targeting on Search only |
| Upload Brevo contacts as Customer Match lists | Keep Brevo for email/WhatsApp only (consented) |
| Use similar/lookalike or "observation" audiences from site data | — |
| Leave GA4 "ads personalisation" or Google signals on | GA4 Admin → Data collection: Google signals **off**; ads personalisation **off for all regions**; no GA4 audiences exported to Ads |
| Use Performance Max, Demand Gen or Display | Search campaigns only |

`ad_personalization` defaults to denied in every region (compliance finding I-4) and no audience exists to use it. GB/EEA/CH visitors send nothing to Google until they consent (basic Consent Mode, `tracking-plan.md` §1). This also removes the biggest GDPR question for the UK: we never use ad data to profile visitors.

## 2. Google: copy rules for this account

Relevant policies: Healthcare and medicines (unproven or speculative claims), Misrepresentation (unreliable or unrealistic claims), Editorial. In the UK the CAP Code and ASA guidance on healing therapies apply; in the US, FTC truth-in-advertising and the state disclosure rules in `00`.

| Avoid in ads | Write instead (examples used in the RSAs) |
| --- | --- |
| Any medical condition, symptom or body part as the reason to book | "For Calm & Emotional Wellbeing", "Rest, Calm & Emotional Ease" |
| Results promised, timeframes, speed of change, before/after, absolutes | "Make Space for Calm", "A Calm, Guided Experience" |
| Credentials, years, client counts we cannot show (founder placeholders) | "Same Healer Every Session", "Healer Based in India" |
| Questions that assert a personal hardship ("Struggling with…?") | Describe the service, not the person |
| Replacing medical care | "Support Alongside Medical Care", "…alongside medical care, never instead of it" |
| Prices other than the charter's | $45/£35 intro, $85/£65 session, $450/£350 programme, $25/£20 membership |
| Testimonials or review stars | None exist; seller ratings only if a compliant review source appears later |

Expect some assets to show "Eligible (limited)". If a disapproval cites healthcare or misrepresentation: remove the asset rather than appeal, log the wording here, and add the pattern to the table above. Automatically created assets are off so Google cannot write copy for us.

## 3. Trademarks and naming

- The Institute for Inner Studies (IIS) owns "Pranic Healing" marks. The ads use "pranic healing" only as a description of the service (keywords and a few headlines) and never as the name of this practice. They never use "Master Choa Kok Sui", "Twin Hearts", "Pranic Crystal Healing" or "Arhatic" (those are also campaign negatives).
- **Founder to confirm with IIS (Gate 0)** that describing his sessions as "pranic healing" in ads is acceptable. Google lets trademark owners restrict a term in ad text after a complaint; if that happens, the pranic campaigns keep their keywords but switch to the energy-healing headline sets (no edit to the landing pages needed).
- Practice name in ads: not used yet. When `{{PRACTICE_NAME}}` is known (and ≤ 30 chars), add it as one headline in every RSA.

## 4. Meta (month 4 onward) — mapping and test plan

**Meta Pixel stays off at launch** (`FEATURES.metaPixel = false`, scope `01` §2). Switch on only when all are true: Gate 1 passed; privacy policy lists Meta as a processor; compliance review approves; the pixel loads only after Marketing consent (`05` §1).

Event mapping (names exactly as `05` §2; GTM fires the Meta tag on the same dataLayer events):

| dataLayer event | Meta standard event | Parameters sent to Meta |
| --- | --- | --- |
| `booking_start` (paid offers only) | `InitiateCheckout` | `value`, `currency` |
| `booking_complete` | `Schedule` | `value`, `currency` |
| `begin_checkout` | `InitiateCheckout` | `value`, `currency` |
| `purchase` | `Purchase` | `value`, `currency` |
| `generate_lead` | `Lead` | `value` (from the lead-value table in `tracking-plan.md` §4), `currency` = USD |
| `contact_click` | `Contact` | none |

Data minimisation: never send `offer_id`, page paths beyond the domain default, `faq_id` or form contents to Meta — offer names like "calm-sleep" can be read as health information. Map to a generic `content_category` of `session`, `programme` or `membership` if a category is needed. No Conversions API at first (no server to run it on except the lead function; revisit in year 2).

Expect Meta to classify the account under its health and wellness restrictions, which can block optimising for lower-funnel events (purchase, schedule) and filter custom parameters. Plan for that: optimise for **landing-page views or leads**, and judge results with GA4/Ads booking data by UTM, not with Meta's own conversion counts.

Meta ad rules on top of §2: no copy that asserts a personal attribute ("you're exhausted", "your stress"); no detailed targeting on health, ethnicity or religion (Meta removed these options) — reach the diaspora through creative, language and community partners, not targeting.

Test plan (months 4–6, only if Gate 1 passed; funded by moving at most $150/month out of the $600 Google budget, taken from whichever campaign has the worst CPA):

| Cell | Offer and destination | Optimise for | Success (after $300 or 6 weeks) | Kill |
| --- | --- | --- | --- | --- |
| A · Diaspora | Free monthly group meditation → `/free-meditation/` (`generate_lead`, `meditation_signup`) | Leads | Cost per registration ≤ $3 **and** ≥ 4% of registrants book within 30 days | Cost per registration > $6 after $150 |
| B · Western | $45/£35 intro → `/lp/stress-relief/?cur=usd|gbp` | Landing-page views | Cost per booking ≤ $70 US / $35 UK (1.25× the Google targets) | No booking after $200 |

UTMs: `utm_source=facebook|instagram`, `utm_medium=cpc`, `utm_campaign=<yyyy-mm>-meta-<cell>`.
