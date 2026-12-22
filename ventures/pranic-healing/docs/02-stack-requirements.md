# 02 · Stack requirements

## 1. Site stack (decided)

**Astro 5, static output, deployed to Cloudflare Pages with one Pages Function.**
1. Astro content collections validate every copy file against a Zod schema at build time, so copy and code can be written in parallel against `04-content-contract.md`.
2. Zero client JS by default → fast mobile LCP on ad landing pages (O1: ≥ 4% click-to-booking); islands only for consent, currency switch, forms, Cal.com embed.
3. `astro build` emits plain `dist/`; Cloudflare Pages picks up `site/functions/api/lead.ts` with no adapter, free tier (100k function requests/day), builds offline after `npm ci`.

| Layer | Choice | Version / notes |
| --- | --- | --- |
| Runtime | Node 22, npm | `npm ci` inside `site/` only |
| Framework | Astro | `^5`, `output: 'static'`, `trailingSlash: 'always'` |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` | No UI kit |
| Content | Astro content layer (`glob` loader) + Zod | Schema in `site/src/content.config.ts` = exactly `04-content-contract.md` §3 |
| SEO | `@astrojs/sitemap`, hand-written JSON-LD helpers | Organization, WebSite, Person, Service+Offer, FAQPage, BlogPosting, BreadcrumbList. No LocalBusiness, no AggregateRating |
| Lead endpoint | Cloudflare Pages Function `site/functions/api/lead.ts` | Validates, honeypot, → Brevo API. Works with JSON and no-JS form posts (303 redirect) |
| Hosting | Cloudflare Pages (free) | Root dir `ventures/pranic-healing/site`, build `npm run build`, output `dist` |
| Type check | `astro check` + `typescript` | Part of `npm run build` |

Patterns borrowed from the reference repo (`askamrendar/lead-generator-website`, MIT): shared lead schema for client + server; honeypot accepted-then-dropped (never a 422 that reveals the trap); dual JSON / form-encoded intake with a no-JS thank-you redirect; delivery "sinks" that never throw; JSON-LD helper functions; single canonical-origin constant with a build guard. Not borrowed: Next.js, Prisma, auth, multi-tenant config, location pages, LocalBusiness/review schema.

## 2. Business tools and monthly cost

| Job | Tool (primary) | Fallback | Monthly cost at launch |
| --- | --- | --- | --- |
| Hosting + lead function | Cloudflare Pages + Functions | Netlify (would need function port) | $0 |
| Domain | Any registrar, `.com` | — | ~$1 ($12/yr) |
| Email @domain, video (Meet, 100 participants), Drive | Google Workspace Business Starter | Zoom Pro ($16) if Meet limits bite | ~$7 (1 user; India pricing lower — verify) |
| Booking | **Cal.com Free** (individual): discovery call + paid session event types, Google Meet links, webhooks, redirect-on-booking | Calendly Standard ($12) | $0 |
| Payments — primary | **PayPal Business (India)** via the Cal.com PayPal app for sessions; PayPal hosted buttons for programmes; PayPal Subscriptions for membership; PayPal invoices for workshops. Receives USD/GBP from cards (guest checkout) and PayPal, settles INR with export docs | — | $0 fixed. Variable ≈ 4.4% + fixed fee + FX spread (likely above the plan's 4.5% line — founder/CA to confirm) |
| Payments — fallback | **Razorpay International** (Payment Pages, Subscriptions, Invoices; USD/GBP cards ~3%, eFIRC per transaction). Swap = change URLs in `site/src/config/commerce.ts` only | Stripe only if Stripe India invites the business (new accounts invite-only since May 2024; individuals cannot take international payments) | $0 fixed |
| Not used | Wise — does not provide receiving accounts to India-resident businesses (verify before relying on it) | — | — |
| Email marketing + CRM | **Brevo Free**: unlimited contacts, 300 emails/day, double opt-in, automations, transactional API, deals pipeline; EU-hosted | MailerLite Free | $0 (Starter ~$9 when sends exceed 300/day) |
| Detailed intake + medical-care acknowledgement | **Tally Free** (EU-hosted), linked from Cal.com confirmation | Google Forms | $0 |
| Glue (Cal.com / PayPal webhooks → Brevo) | Make.com Free (1,000 ops/month) | Manual CSV import weekly | $0 |
| Tag management, analytics, ads tracking | GTM, GA4 (Consent Mode v2), Google Ads conversions, Search Console | — | $0 |
| Behaviour analytics | Microsoft Clarity (flag `clarity`, only with analytics consent) | — | $0 |
| Social pixel | Meta Pixel (flag `metaPixel: false` at launch) | — | $0 |
| Messaging | WhatsApp Business app (manual broadcast lists, opt-in only) | — | $0 |
| Design | Canva Free | Canva Pro ($15) | $0 |
| **Total at launch** | | | **≈ $8 / month** (cap $150; planned upgrades Brevo $9 + Zoom $16 + Canva $15 → ≈ $48 worst case) |

One-time setup (cap $3,500): legal review of site copy, terms, disclaimer, US disclosure form $800–1,200 · CA consult on GST/export of services $100–200 · portrait photography $150–300 · domain first year $12 · logo/wordmark DIY in Canva $0–200 · build by agents $0. Total ≈ $1,100–1,900. Insurance ($50/month) is a business cost in the plan, not a tool.

## 3. Agent stack

| # | Agent | Owns (write) | Reads | Produces | Phase | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | scope-architect | `docs/01-09` | plan, charter, ref repo | Scope, stack, WBS, content + tracking contracts | 1 | — |
| 2 | web-developer | `site/**` except `site/src/content/**` | 02, 03, 04, 05 | Buildable site on fixtures, lead function, consent, dataLayer | 2 | 04, 05 only |
| 3 | brand-copywriter | `site/src/content/{pages,offers,faqs,events,testimonials}/**`, `marketing/brand/**` | 01, 04, plan | Voice guide, all page/offer/FAQ/event copy | 2 | 04 only |
| 4 | seo-specialist | `site/src/content/blog/**`, `marketing/seo/**` | 01, 04, 05 | Keyword map, technical checklist, 4 articles | 2 | 04 only |
| 5 | paid-growth-analyst | `marketing/paid/**`, `marketing/analytics/**` | 01, 05, plan | Google Ads build, GTM/GA4 plan, KPI dashboard spec | 2 | 05 only |
| 6 | crm-automation-specialist | `marketing/{crm,email,whatsapp,referral}/**` | 01, 05, plan | Brevo spec, sequences, WhatsApp templates, referral | 2 | 05 only |
| 7 | compliance-reviewer | `pm/reviews/compliance-*.md` | everything | Findings by severity with file + line | 3a | phase 2 done |
| 8 | qa-integrator | any file (logged) | everything | Build on real content green, test log | 3a → 3c | phase 2 done |
| 9 | project-manager | `pm/**` | everything | Routing, efficiency log, commits | all | — |

Order: **1 → (2, 3, 4, 5, 6 in parallel) → 7 + 8 in parallel → targeted fix runs routed by PM → 8 final sign-off.**
Interfaces that make phase 2 independent: content schema (04 §3), page ids and routes (01 §4, 04 §2), placeholder tokens (04 §5), commerce config shape (04 §6), event names, form ids and Brevo attributes (05). Changes to any of these go through the PM and are recorded in the contract file, never agreed agent-to-agent.
