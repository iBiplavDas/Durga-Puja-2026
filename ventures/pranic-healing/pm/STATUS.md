# Project status

| Phase | Work | Owner | State |
| --- | --- | --- | --- |
| 0 | Agent roster, charter, brief | project-manager | done |
| 1 | Scope of work, stack, work breakdown, content + tracking contracts | scope-architect | done (verified) |
| 2 | Site build | web-developer | in progress |
| 2 | Page and offer copy, voice guide | brand-copywriter | in progress |
| 2 | SEO strategy and launch articles | seo-specialist | in progress |
| 2 | Google Ads build, tracking plan, KPI dashboard | paid-growth-analyst | in progress |
| 2 | CRM pipeline, email/WhatsApp sequences, referral | crm-automation-specialist | in progress |
| 3 | Compliance review | compliance-reviewer | waiting on phase 2 |
| 3 | Build, test, integrate | qa-integrator | waiting on phase 2 |

## Hand-off queue

| From | To | Request | State |
| --- | --- | --- | --- |
| seo-specialist | brand-copywriter | Apply titles, descriptions and H1s from `marketing/seo/keyword-map.md` §2 (four primary keywords changed from `01` §4) | done on 15 pages (programme offer titles open, minor) |
| seo-specialist | web-developer / qa | `?cur=` pages canonicalise to the clean URL; schema per page per checklist | queued for QA |
| seo-specialist | founder | IIS confirmation of method-history wording and scan/cleanse/energise step names in articles | founder input |
| paid-growth-analyst | web-developer / qa | Landing anchors `#book #prices #how-it-works #faq`; discovery-call `booking_complete` value 40 USD / 30 GBP; add Clarity tag via GTM or remove direct load | queued for QA |
| paid-growth-analyst | crm | Feed "PH – Revenue log" sheet; Cal.com redirect appends offer + booking id | check in WP5 output |
| paid-growth-analyst | founder | Gate 1/2 bands derived (plan gives only $3,550 m6, $7,900 m12, <$2,000 stop rule) | founder input |

## PM decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-22 | One primary Google Ads conversion "Purchase" with dynamic value covers programmes and membership | Low conversion volume early; one action trains bidding faster |
| 2026-12-22 | Consent Mode v2 **advanced** (tags load, default denied in UK/EEA/CH, cookieless pings only until consent) | Keeps modelled conversions; compliant because nothing is stored before consent. Compliance reviewer to confirm |
| brand-copywriter | web-developer / qa | Element ids `#book #join #register #audio #enquiry`; strip "+" from WhatsApp in wa.me links; confirm `/downloads/guided-meditation.mp3` | queued for QA |
| brand-copywriter | founder / legal | Refund terms, programme 10-week limit, retention periods, US disclosure, Indian governing law are drafts | legal review |
| crm | brand-copywriter | Paste referral terms block (`marketing/referral/programme.md` §"Terms text") into `terms.md` §10 | done (verified) |
| crm | web-developer / qa | DOI call sends `attributes:{MARKETING_OPTIN:true}`; lead API never downgrades `STAGE` or overwrites `LEAD_SOURCE`; `BREVO_DOI_REDIRECT_URL=/free-meditation/`; optional GBP Cal.com event types in `commerce.ts` | queued for QA |
