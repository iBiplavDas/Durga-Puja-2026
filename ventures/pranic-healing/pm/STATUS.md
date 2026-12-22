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
| 3 | Compliance review | compliance-reviewer | round 1 done; all owner fixes closed. Open: H-2 (founder: UK rep), consent checks 3–4 need a published test GTM container |
| 3 | Build, test, integrate | qa-integrator | done (verified): 31 pages, 13/13 tests, 0 broken links |

## Hand-off queue

| From | To | Request | State |
| --- | --- | --- | --- |
| seo-specialist | brand-copywriter | Apply titles, descriptions and H1s from `marketing/seo/keyword-map.md` §2 (four primary keywords changed from `01` §4) | done on 15 pages (programme offer titles open, minor) |
| seo-specialist | web-developer / qa | `?cur=` pages canonicalise to the clean URL; schema per page per checklist | done (QA round 1) |
| seo-specialist | founder | IIS confirmation of method-history wording and scan/cleanse/energise step names in articles | founder input |
| paid-growth-analyst | web-developer / qa | Landing anchors `#book #prices #how-it-works #faq`; discovery-call `booking_complete` value 40 USD / 30 GBP; add Clarity tag via GTM or remove direct load | done (QA round 1) |
| paid-growth-analyst | crm | Feed "PH – Revenue log" sheet; Cal.com redirect appends offer + booking id | done (automations.md) |
| paid-growth-analyst | founder | Gate 1/2 bands derived (plan gives only $3,550 m6, $7,900 m12, <$2,000 stop rule) | founder input |

## PM decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-22 | One primary Google Ads conversion "Purchase" with dynamic value covers programmes and membership | Low conversion volume early; one action trains bidding faster |
| 2026-12-22 | ~~Consent Mode v2 advanced everywhere~~ → **basic in GB/EEA/CH, advanced elsewhere** | Reversed on compliance finding I-1: cookieless pings read device data (PECR reg. 6) and modelling thresholds won't be met at this spend |
| brand-copywriter | web-developer / qa | Element ids `#book #join #register #audio #enquiry`; strip "+" from WhatsApp in wa.me links; confirm `/downloads/guided-meditation.mp3` | done (QA round 1) |
| brand-copywriter | founder / legal | Refund terms, programme 10-week limit, retention periods, US disclosure, Indian governing law are drafts | legal review |
| crm | brand-copywriter | Paste referral terms block (`marketing/referral/programme.md` §"Terms text") into `terms.md` §10 | done (verified) |
| crm | web-developer / qa | DOI call sends `attributes:{MARKETING_OPTIN:true}`; lead API never downgrades `STAGE` or overwrites `LEAD_SOURCE`; `BREVO_DOI_REDIRECT_URL=/free-meditation/`; optional GBP Cal.com event types in `commerce.ts` | done (QA round 1) |

## Founder decisions needed before launch

| Item | Why | Cost |
| --- | --- | --- |
| Appoint a UK GDPR Art. 27 representative (compliance H-2) | India-based controller processing UK health data | ~£100–300 / year |
| IIS written OK on method wording, Twin Hearts name, "pranic healing" in ads (Gate 0) | Trademarks | — |
| Legal review of terms, disclaimer, US disclosure, privacy | Drafts by agents, not lawyers | in $3,500 setup budget |
| Founder facts: name, photo, certification, years, languages, contact, domain | 17+ placeholders | — |

## Next steps

1. Founder fills the 20 tokens in `site/src/config/founder.json` and the 14 SETUP items (`npm run placeholders` lists them; full list in `pm/reviews/qa-01.md`).
2. Founder clears Gate 0: IIS written OK, UK Art. 27 rep, legal review (terms, disclaimer, US disclosure, privacy; GTM-loader-before-consent question).
3. Create accounts per `docs/02` (Cloudflare Pages, Cal.com, PayPal, Brevo, Tally, Make, GTM/GA4/Ads), publish a test GTM container, then compliance round 2 + QA consent checks 3–4.
4. Deploy with `STRICT_PLACEHOLDERS=1`; import `marketing/paid/google-ads-editor.csv` with campaigns Paused; enable after round 2 passes.

## Hosting (interim)

| Date | Decision | Detail |
| --- | --- | --- |
| 2026-12-22 | Founder: host on the Durga domain subfolder for now | `https://pujoparikramaguide.in/healing/`, built by the Durga deploy workflow (`npm run build:pages` → `app/healing/`), only from the default branch. Preview mode: noindex on every page, banner, forms closed, no tracking. Durga service worker bypasses `/healing/` (v62) so it never caches or replaces the app shell. |
| 2026-12-22 | Private claude.ai preview | https://claude.ai/artifact/LoBaFy2oainYV3ydAxwRem (owner-only) |
