# 01 · Scope of work

Owner: scope-architect · Source: `docs/00-business-plan.md` (the plan wins on any conflict) · Rules: `pm/TEAM-CHARTER.md`

## 1. Objectives (tied to the plan's numbers)

| # | Objective | Target | How the build serves it |
| --- | --- | --- | --- |
| O1 | Convert paid clicks to a first booking | ≥ 4% of ad clicks book (discovery call or intro); stop-and-fix if < 2% after 1,000 clicks | Two no-nav ad landing pages, one-step booking (Cal.com embed), price shown in the visitor's currency |
| O2 | First-booking cost | ≤ $55 US, ≤ $25 UK | Conversion tracking on every booking/lead (see `05-tracking-contract.md`) so Google Ads can bid to it |
| O3 | New paying clients | ~17 / month at base case (60 sessions/month by month 12) | Funnels for both segments: diaspora (free meditation) and Western seekers (ads → intro) |
| O4 | Recurring revenue | 100 members by month 12 | Membership page + subscription checkout + member onboarding emails |
| O5 | Revenue gates | $3,550/mo by month 6, $7,900/mo by month 12 | KPI dashboard reads the same events; Gate 2 stop rule visible on it |
| O6 | Never look dormant | ≥ 1 bookable free group session visible every month | `events` collection; site shows next date in visitor's time zone, never a past date |
| O7 | Stay compliant | 0 medical claims; consent before non-essential tracking | Wellbeing-only copy, disclaimer page, Consent Mode v2, compliance review gate |
| O8 | Run cheap | Tools ≤ $150/month; setup ≤ $3,500 | Free tiers (see `02-stack-requirements.md`, launch ≈ $8/month) |

Leading-indicator targets (assumptions, PM to validate after month 1): 80 free-meditation registrations/month by month 3; 25% of registrants attend; 10% of attendees book a discovery call or intro; audio download → booking 3% within 30 days.

## 2. In scope / out of scope

| In scope (this build) | Out of scope |
| --- | --- |
| Static marketing site (Astro 5) in `site/`, single practice, online only | Location / city pages, multi-tenant anything |
| Pages listed in §4, blog index + 4 launch articles, 2 ad landing pages | Courses (no IIS teaching licence) — feature flag `courses: false`, no pages built |
| One lead endpoint (`/api/lead`, Cloudflare Pages Function) → Brevo | Client portal, logins, member area |
| Booking (Cal.com embed) and hosted checkout links (PayPal primary, Razorpay fallback) | Building a custom checkout or storing card data |
| GTM + GA4 + Google Ads conversions with Consent Mode v2; Clarity behind flag | Meta Pixel live (mapping defined, flag off); TikTok etc. |
| USD/GBP price display with currency switch | Canada/Australia launch (schema supports CAD/AUD; content written market-neutral) |
| Brevo lists, attributes, email sequences, WhatsApp templates, referral rules (as specs + copy) | Paid WhatsApp API, SMS |
| Google Ads build sheet (campaigns, keywords, RSAs, negatives), tracking plan, KPI dashboard spec | Running ads, spending money, creating live accounts |
| Privacy, terms, wellbeing disclaimer, cookie consent | Legal sign-off (one-time paid legal review — founder action) |
| Testimonials component behind flag `testimonials: false` | Any invented testimonial, review, credential, client count or press logo |

## 3. Deliverables

| Deliverable | Path | Owner |
| --- | --- | --- |
| Scope, stack, work breakdown, content + tracking contracts | `docs/01`–`05` | scope-architect |
| Buildable site with fixtures, lead function, consent + dataLayer | `site/**` (not `site/src/content/**`) | web-developer |
| Page, offer, FAQ, event copy; voice guide | `site/src/content/{pages,offers,faqs,events}/**`, `marketing/brand/**` | brand-copywriter |
| Keyword map, technical SEO checklist, 4 launch articles | `marketing/seo/**`, `site/src/content/blog/**` | seo-specialist |
| Google Ads build, GTM/GA4 tracking plan, KPI dashboard spec | `marketing/paid/**`, `marketing/analytics/**` | paid-growth-analyst |
| Brevo setup spec, email + WhatsApp sequences, referral programme | `marketing/{crm,email,whatsapp,referral}/**` | crm-automation-specialist |
| Compliance findings | `pm/reviews/compliance-*.md` | compliance-reviewer |
| Integrated build on real content, test log | `pm/reviews/qa-*.md` + fixes | qa-integrator |

## 4. Sitemap

Page ids are the filenames in `site/src/content/pages/` (see `04-content-contract.md`). `T` = template: S standard, L landing (no nav, one CTA), G legal, X thank-you (noindex). Keywords are the copywriter's starting point; SEO refines in `marketing/seo/keyword-map.md`.

| URL | Page id | T | Job | Primary CTA (`cta_id`) | Primary keyword |
| --- | --- | --- | --- | --- | --- |
| `/` | `home` | S | Explain offer in 5 s, route both segments | Book free discovery call (`book_discovery`) | pranic healing online |
| `/what-is-pranic-healing/` | `what-is-pranic-healing` | S | How it works, what a session feels like, safety | Join free meditation (`join_meditation`) | what is pranic healing |
| `/sessions/` | `sessions` | S | Discovery, intro, standard session + prices | Book intro session (`book_intro`) | distance energy healing session |
| `/programmes/` | `programmes` | S | 4 tracks overview, "programmes not one-offs" | Book discovery call (`book_discovery`) | energy healing programme |
| `/programmes/calm-and-sleep/` | offer `programme-calm-sleep` | S | Track page | Book discovery call | energy healing for stress and sleep |
| `/programmes/relationships-and-forgiveness/` | offer `programme-relationships` | S | Track page | Book discovery call | forgiveness healing session |
| `/programmes/clarity-and-prosperity/` | offer `programme-clarity` | S | Track page | Book discovery call | energy healing for clarity |
| `/programmes/meditation-and-spiritual-practice/` | offer `programme-meditation` | S | Track page | Book discovery call | guided meditation programme online |
| `/membership/` | `membership` | S | Weekly group healing + monthly meditation, $25/£20 | Join membership (`join_membership`) | online group healing |
| `/workshops/` | `workshops` | S | B2B stress workshops | Enquire (`workshop_enquiry`) | workplace stress workshop online |
| `/about/` | `about` | S | Named, certified healer (placeholders) | Book discovery call | `{{HEALER_NAME}}` pranic healer |
| `/free-meditation/` | `free-meditation` | S | Lead magnet: monthly group meditation + guided audio | Register (`join_meditation`), Download (`get_audio`) | free online group meditation |
| `/book/` | `book` | S | Cal.com discovery-call embed | — (embed) | book pranic healing session |
| `/faq/` | `faq` | S | Objections, safety, payment, time zones | Book discovery call | pranic healing faq |
| `/blog/` + `/blog/<slug>/` | `blog` + blog entries | S | SEO, end-of-article CTA | per article | per article |
| `/contact/` | `contact` | S | Contact form, WhatsApp, email | Send (`contact_submit`) | — |
| `/privacy/` `/terms/` `/disclaimer/` | `privacy` `terms` `disclaimer` | G | Legal; cookie section inside privacy | — | — |
| `/lp/stress-relief/` | `lp-stress-relief` | L | Google Ads, Western "energy healing" searches | Book intro session (`book_intro`) | energy healing for stress |
| `/lp/pranic-healing-online/` | `lp-pranic-healing-online` | L | Google Ads, "pranic healing" searches + diaspora | Book discovery call (`book_discovery`) | pranic healing (head term, US + UK) |
| `/thank-you/meditation/` `/download/` `/booking/` `/purchase/` `/contact/` | `thank-you-*` | X | Confirm, set expectation, next step, fire conversion | Next-step CTA | — |
| `/404` | `not-found` | S | Recover | Home | — |

## 5. User journeys

| Journey | Steps | Conversion events |
| --- | --- | --- |
| A · Diaspora visitor | WhatsApp/temple/community link with UTM → `/free-meditation/` → registers (name, email, WhatsApp optional, country, time zone) → `/thank-you/meditation/` → Brevo confirmation + reminder emails (and optional WhatsApp) → attends on Meet → follow-up email: discovery call / intro / membership → `/book/` → Cal.com → `/thank-you/booking/` | `generate_lead` (meditation_signup) → `booking_complete` |
| B · Western ad click | Searches "energy healing for stress" (US/UK) → ad → `/lp/stress-relief/?cur=gbp` → sees price in GBP → books intro (Cal.com + PayPal) → `/thank-you/booking/` → intake (Tally) → session → programme offer email → programme checkout → `/thank-you/purchase/`. Not ready: downloads guided audio → 5-email nurture → books | `booking_start`, `booking_complete`, or `generate_lead` (audio_download) → `begin_checkout` → `purchase` |
| C · Returning member | Monthly member email → link to weekly session (Meet, sent by email) → referral prompt (1 free session per 2 referred clients) → programme upsell → `/programmes/<track>/` → checkout | `cta_click`, `begin_checkout`, `purchase` |
| D · Workplace lead | LinkedIn / diaspora business network → `/workshops/` → enquiry form → healer replies with proposal + PayPal invoice | `generate_lead` (workshop_enquiry) |

## 6. Assumptions

1. Founder can open a **PayPal Business** account (India) and connect it to Cal.com; Razorpay international activation is the fallback; Stripe India is invite-only (not planned).
2. Domain is registered by the founder; placeholder `{{DOMAIN}}` until then. Hosting on Cloudflare Pages (free).
3. Sessions run on Google Meet via Google Workspace; group meditation ≤ 100 live attendees.
4. All dates and times are entered in IST (`+05:30`) and shown to visitors in their own time zone.
5. Healer works the split day from the plan (UK 6–11 pm IST; US 5:30–8:30 am IST, ≤ 4 mornings/week) — Cal.com availability set accordingly.
6. "Pranic healing, as taught by Master Choa Kok Sui" and "Meditation on Twin Hearts" are used only via tokens (`{{MCKS_ATTRIBUTION}}`, `{{TWIN_HEARTS_NAME}}`) pending IIS confirmation.
7. Testimonials ship off; none exist that meet the claims rules yet.

## 7. Founder inputs needed (blocks launch, not build)

| Input | Token / config | Needed by |
| --- | --- | --- |
| Healer full name, first name, practice name (under his own name) | `{{HEALER_NAME}}` `{{HEALER_FIRST_NAME}}` `{{PRACTICE_NAME}}` | Launch |
| Portrait photo (≥ 1200 px, licensed) | `{{HEALER_PHOTO}}` | Launch |
| IIS certification level + certifying body, years of practice | `{{CERT_LEVEL}}` `{{CERT_BODY}}` `{{YEARS_PRACTICE}}` | Launch |
| Languages offered | `{{LANGUAGES}}` | Launch |
| City/state in India (for "based in") | `{{BASE_CITY}}` | Launch |
| Business legal name, address, contact email, WhatsApp number | `{{BUSINESS_LEGAL_NAME}}` `{{BUSINESS_ADDRESS}}` `{{CONTACT_EMAIL}}` `{{WHATSAPP_NUMBER}}` | Launch (privacy/terms) |
| Domain | `{{DOMAIN}}` | Launch |
| IIS written OK on method description and Twin Hearts naming | `{{MCKS_ATTRIBUTION}}` `{{TWIN_HEARTS_NAME}}` | Launch |
| Cal.com username + event links, PayPal button/subscription links | `site/src/config/commerce.ts` | Launch |
| Brevo API key + list IDs; GTM ID; GA4 ID; Ads conversion IDs | Cloudflare env vars / `site/src/config/analytics.ts` | Launch |
| Free meditation dates (monthly) | `site/src/content/events/` | Launch, then monthly |
| Guided meditation audio (MP3, 10–15 min, his voice) and its title | replaces `site/public/downloads/guided-meditation.mp3`; `{{AUDIO_TITLE}}` | Launch |
| Compliant testimonials with written consent | `site/src/content/testimonials/` + flag | Post-launch |
| Legal review, CA sign-off on GST/forex, liability insurance | — (founder actions) | Before first paid booking |
