# 04 · Content contract (copy ⇄ code)

This file is the interface between the writers (brand-copywriter, seo-specialist) and the web-developer. The web-developer implements §3 **verbatim** in `site/src/content.config.ts`; writers write files that pass it. Neither side changes a field, id or token without a PM-approved edit to this file. Analytics names live in `05-tracking-contract.md`.

## 1. Ownership and locations

All paths relative to `ventures/pranic-healing/site/`.

| Collection | Path | Format | Writer | Entry id |
| --- | --- | --- | --- | --- |
| pages | `src/content/pages/<page-id>.md` | Markdown + YAML frontmatter | brand-copywriter | filename ∈ `PAGE_IDS` |
| offers | `src/content/offers/<offer-id>.md` | Markdown + YAML | brand-copywriter | filename ∈ `OFFER_IDS` |
| faqs | `src/content/faqs/<faq-id>.md` | Markdown + YAML | brand-copywriter | kebab-case, free |
| events | `src/content/events/<YYYY-MM-DD>-<slug>.md` | Markdown + YAML | brand-copywriter | free |
| testimonials | `src/content/testimonials/<id>.md` | Markdown + YAML | brand-copywriter (founder-supplied only; ship **none**) | free |
| blog | `src/content/blog/<slug>.md` | Markdown + YAML | seo-specialist | slug = URL |
| fixtures | `fixtures/content/<collection>/…` | same as above | web-developer | same rules |

Config the content reads (web-developer owns, others read only): `src/config/ids.ts` (the §2 lists), `src/config/founder.json`, `src/config/commerce.ts`, `src/config/features.ts`, `src/config/images.ts`, `src/config/analytics.ts`.

Charter note: `faqs/`, `events/`, `testimonials/` are assigned to brand-copywriter by this contract (PM to confirm in the charter).

## 2. Ids (closed lists — the build rejects anything else)

```ts
export const PAGE_IDS = ['home','what-is-pranic-healing','sessions','programmes','membership','workshops','about',
  'free-meditation','book','faq','contact','privacy','terms','disclaimer','blog','lp-stress-relief',
  'lp-pranic-healing-online','thank-you-meditation','thank-you-download','thank-you-booking',
  'thank-you-purchase','thank-you-contact','not-found'] as const;            // all 23 required
export const OFFER_IDS = ['discovery-call','intro-session','standard-session','programme-calm-sleep',
  'programme-relationships','programme-clarity','programme-meditation','membership','workshop'] as const; // all 9 required
export const CTA_IDS = ['book_discovery','book_intro','book_standard','join_meditation','get_audio',
  'join_membership','buy_programme','workshop_enquiry','contact_submit','whatsapp','read_more'] as const;
export const FORM_IDS = ['meditation_signup','audio_download','contact','workshop_enquiry'] as const;
export const IMAGE_KEYS = ['healer-portrait','hero-calm','meditation-group','workshop-team','programme-calm-sleep',
  'programme-relationships','programme-clarity','programme-meditation','og-default'] as const;
export const FAQ_CATEGORIES = ['general','sessions','booking-payment','programmes','membership','safety','workshops'] as const;
```

Routes: page id → URL per `01-scope-of-work.md` §4 (`home` → `/`, `lp-stress-relief` → `/lp/stress-relief/`, `thank-you-booking` → `/thank-you/booking/`, `not-found` → `/404`). Programme offers render at `/programmes/<slug>/`. Blog entries at `/blog/<filename>/`.

## 3. Schema (implement verbatim in `src/content.config.ts`)

```ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { PAGE_IDS, OFFER_IDS, CTA_IDS, FORM_IDS, IMAGE_KEYS, FAQ_CATEGORIES } from './config/ids';

const ROOT = process.env.CONTENT_SOURCE === 'fixtures' ? './fixtures/content' : './src/content';
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `${ROOT}/${dir}` });

const cta = z.object({
  label: z.string().max(32),
  href: z.string().regex(/^(\/|#|https:\/\/)/),          // root-relative with trailing slash, anchor, or https
  cta_id: z.enum(CTA_IDS),
  offer_id: z.enum(OFFER_IDS).optional(),
});
const item = z.object({ title: z.string().max(40), body: z.string().max(220) });

const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), heading: z.string().max(70).optional(), body: z.string().max(2000) }),
  z.object({ type: z.literal('outcomes'), heading: z.string().max(70),
    items: z.array(item.extend({ icon: z.enum(['calm','sleep','heart','clarity','spirit','shield']).optional() })).min(2).max(6) }),
  z.object({ type: z.literal('steps'), heading: z.string().max(70), items: z.array(item).min(2).max(5) }),
  z.object({ type: z.literal('offers'), heading: z.string().max(70), intro: z.string().max(240).optional(),
    offer_ids: z.array(z.enum(OFFER_IDS)).min(1) }),
  z.object({ type: z.literal('faq'), heading: z.string().max(70),
    category: z.enum(FAQ_CATEGORIES).optional(), faq_ids: z.array(z.string()).optional() }),   // neither = all
  z.object({ type: z.literal('lead_form'), form_id: z.enum(FORM_IDS), heading: z.string().max(70),
    body: z.string().max(300).optional(), submit_label: z.string().max(28) }),
  z.object({ type: z.literal('next_event'), heading: z.string().max(70), body: z.string().max(300).optional() }),
  z.object({ type: z.literal('booking_embed'), offer_id: z.enum(['discovery-call','intro-session','standard-session']) }),
  z.object({ type: z.literal('healer'), heading: z.string().max(70), body: z.string().max(1200) }),
  z.object({ type: z.literal('testimonials'), heading: z.string().max(70) }),      // renders nothing unless features.testimonials
  z.object({ type: z.literal('cta'), heading: z.string().max(70), body: z.string().max(300).optional(), cta }),
  z.object({ type: z.literal('disclaimer_note') }),                                // standard wellbeing notice, text from disclaimer page summary
]);

const pages = defineCollection({ loader: md('pages'), schema: z.object({
  template: z.enum(['standard','landing','legal','thank-you']),
  seo: z.object({
    title: z.string().min(20).max(60),                     // full <title>; no suffix is appended
    description: z.string().min(70).max(155),
    noindex: z.boolean().default(false),                   // forced true for landing + thank-you templates
    og_image: z.enum(IMAGE_KEYS).optional(),
  }),
  hero: z.object({
    eyebrow: z.string().max(40).optional(),
    h1: z.string().max(70),
    subhead: z.string().max(240),
    image: z.enum(IMAGE_KEYS).optional(),
    primary_cta: cta.optional(),
    secondary_cta: cta.optional(),
    trust_line: z.string().max(120).optional(),
  }),
  blocks: z.array(block).default([]),                       // rendered in order, then the markdown body
  summary: z.string().max(300).optional(),                 // disclaimer page: text reused by `disclaimer_note`
  updated: z.coerce.date().optional(),                     // required when template = legal
  founder_confirm: z.array(z.string()).default([]),        // notes for founder/IIS confirmation; never rendered
}).refine(p => p.template !== 'legal' || p.updated, { message: 'legal pages need `updated`' }) });

const offers = defineCollection({ loader: md('offers'), schema: z.object({
  name: z.string().max(50),
  kind: z.enum(['call','session','programme','membership','workshop']),
  track: z.enum(['calm-sleep','relationships','clarity','meditation']).optional(),
  slug: z.string().regex(/^[a-z0-9-]+$/).optional(),        // programmes only → /programmes/<slug>/
  summary: z.string().max(200),
  duration: z.string().max(40),
  format: z.enum(['video','distance','video-or-distance','group-online','online-workshop']),
  includes: z.array(z.string().max(90)).min(2).max(8),
  outcomes: z.array(z.string().max(90)).max(6).default([]),
  who_for: z.string().max(240),
  cta_label: z.string().max(32),
  order: z.number().int(),
  featured: z.boolean().default(false),
  visible: z.boolean().default(true),
  image: z.enum(IMAGE_KEYS).optional(),
  seo: z.object({ title: z.string().min(20).max(60), description: z.string().min(70).max(155) }).optional(),
  founder_confirm: z.array(z.string()).default([]),
}).refine(o => o.kind !== 'programme' || (o.slug && o.track && o.seo), { message: 'programmes need slug, track, seo' }) });

const faqs = defineCollection({ loader: md('faqs'), schema: z.object({
  question: z.string().max(120),
  category: z.enum(FAQ_CATEGORIES),
  order: z.number().int(),
}) });                                                     // body = answer, ≤ 120 words, no headings

const events = defineCollection({ loader: md('events'), schema: z.object({
  title: z.string().max(70),
  kind: z.enum(['free-meditation','member-session','public-workshop']),
  start: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?\+05:30$/),   // IST, explicit offset
  duration_min: z.number().int().min(15).max(240),
  summary: z.string().max(200),
  status: z.enum(['scheduled','cancelled']).default('scheduled'),
  founder_confirm: z.array(z.string()).default([]),
}) });

const testimonials = defineCollection({ loader: md('testimonials'), schema: z.object({
  quote: z.string().max(300),
  attribution: z.string().max(40),                         // "Priya, London" — first name + city only
  market: z.enum(['us','uk','ca','au','other']),
  offer_id: z.enum(OFFER_IDS),
  consent_on_file: z.literal(true),
  compliance_approved: z.boolean(),
  date: z.coerce.date(),
}) });

const blog = defineCollection({ loader: md('blog'), schema: z.object({
  title: z.string().max(70),                               // H1
  seo_title: z.string().min(20).max(60),
  description: z.string().min(70).max(155),
  published: z.coerce.date(),
  updated: z.coerce.date().optional(),
  author: z.string().default('{{HEALER_NAME}}'),
  primary_keyword: z.string(),
  secondary_keywords: z.array(z.string()).max(8).default([]),
  market: z.enum(['us','uk','global']),
  category: z.enum(['stress-sleep','relationships','meditation','about-pranic-healing']),
  image: z.enum(IMAGE_KEYS).optional(),
  image_alt: z.string().max(125).optional(),
  cta: z.enum(['book_discovery','book_intro','join_meditation','get_audio']),
  faq: z.array(z.object({ q: z.string().max(120), a: z.string().max(600) })).max(6).default([]),
  draft: z.boolean().default(false),                       // drafts excluded from build output
  founder_confirm: z.array(z.string()).default([]),
}) });

export const collections = { pages, offers, faqs, events, testimonials, blog };
```

Build-time checks the web-developer adds (fail the build): every `PAGE_IDS` and `OFFER_IDS` file exists and no extra files exist; every `faq_ids` reference resolves; unknown `{{TOKEN}}` names; internal `href`s and markdown links resolve to a built route.

## 4. Writing rules (both writers)

| Rule | Detail |
| --- | --- |
| Headings | Body markdown uses `##` and `###` only; the H1 comes from frontmatter |
| Links | Root-relative with trailing slash: `/sessions/`, `/free-meditation/#register`. No raw HTML, no iframes |
| Prices | Never type a price. Use `{{PRICE:<offer-id>}}` (or `{{PRICE:<offer-id>:per_session}}` for programmes). Renders in the visitor's currency |
| Founder facts | Only via §5 tokens. Never invent names, credentials, years, client counts, reviews, press |
| Claims | Wellbeing only (charter rule 1). Every page that describes sessions includes a `disclaimer_note` block or links `/disclaimer/` |
| Method name | "pranic healing" lower-case as a generic practice; the attribution phrase only as `{{MCKS_ATTRIBUTION}}`; Twin Hearts only as `{{TWIN_HEARTS_NAME}}`; add a `founder_confirm` note wherever used |
| Market neutrality | No "here in the US/UK"; spell UK-neutral words both markets accept (e.g. "programme" ok for both); time zones as "your time zone" |
| Length limits | Schema `max()` counts the raw string, tokens included — keep a 10-character margin where a token appears |
| Length guide | Home ≤ 900 words; offer/track pages 400–700; landing pages ≤ 500 above the fold + body; FAQ answers ≤ 120; articles 1,000–1,600 |
| Thank-you pages | Say what happens next, when, from whom; one next-step CTA |
| Landing pages | `template: landing`, one primary CTA repeated ≥ 2×, no outbound links except booking |

## 5. Placeholder tokens

Syntax `{{UPPER_SNAKE}}`. Allowed in any string field and in markdown bodies. Values live in `src/config/founder.json` (`{ "HEALER_NAME": "", … }`); empty string = unresolved. Unresolved tokens render as a highlighted `[HEALER_NAME]` in dev/fixture builds. `npm run placeholders` lists every unresolved token with file paths; `STRICT_PLACEHOLDERS=1 npm run build` fails if any remain (launch gate). Unknown token names always fail the build.

| Token | Meaning | Example final value | Typical use |
| --- | --- | --- | --- |
| `{{HEALER_NAME}}` | Healer's full name | "Rajesh Mehta" (illustrative) | About, hero, author, schema `Person` |
| `{{HEALER_FIRST_NAME}}` | First name | "Rajesh" | Conversational copy, emails |
| `{{PRACTICE_NAME}}` | Brand, built on his own name | "Rajesh Mehta Healing" | Logo text, titles, schema `Organization` |
| `{{HEALER_PHOTO}}` | Path to licensed portrait | `/images/healer.jpg` | `healer` block, OG image |
| `{{CERT_LEVEL}}` | IIS certification level | "Certified Pranic Healer" | About, trust line |
| `{{CERT_BODY}}` | Certifying organisation | "Institute for Inner Studies" | About |
| `{{YEARS_PRACTICE}}` | Whole years | "12" | Trust line |
| `{{LANGUAGES}}` | Session languages | "English, Hindi and Gujarati" | About, FAQ, diaspora LP |
| `{{BASE_CITY}}` | City in India | "Pune, India" | About, footer |
| `{{BUSINESS_LEGAL_NAME}}` | Legal entity / sole proprietor | — | Privacy, terms, footer |
| `{{BUSINESS_ADDRESS}}` | Postal address | — | Privacy, terms |
| `{{CONTACT_EMAIL}}` | Public email | `hello@{{DOMAIN}}` | Contact, footer, legal |
| `{{WHATSAPP_NUMBER}}` | E.164, no spaces | `+91XXXXXXXXXX` | Contact, `whatsapp` CTA |
| `{{DOMAIN}}` | Apex domain | `example.com` | Canonicals, legal, emails |
| `{{MCKS_ATTRIBUTION}}` | IIS-approved method description | "pranic healing, as taught by Master Choa Kok Sui" (pending IIS) | What-is page, about |
| `{{TWIN_HEARTS_NAME}}` | Approved name of the monthly meditation | "Meditation on Twin Hearts" (pending IIS) | Membership, free meditation |
| `{{AUDIO_TITLE}}` | Title of the guided audio | "10-minute calm breathing" | Free-meditation page, emails |
| `{{UK_REP_NAME}}` `{{UK_REP_ADDRESS}}` `{{UK_REP_EMAIL}}` | UK GDPR Art. 27 representative (compliance-01 H-2) | founder appoints; legal review | `privacy.md` §1 |
| `{{MN_OUCAHCP_ADDRESS}}` `{{MN_OUCAHCP_PHONE}}` | Minnesota Office of Unlicensed Complementary and Alternative Health Care Practice contact (compliance-01 H-3) | legal reviewer confirms | `disclaimer.md` US statement |
| `{{PRICE:<offer-id>}}` / `{{PRICE:<offer-id>:per_session}}` | System: price from `commerce.ts` in active currency | "$45" / "£35"; "from $500" for workshop; "$25 a month" | Any copy |
| `{{NEXT_MEDITATION}}` | System: next scheduled `free-meditation` event, visitor's time zone | "Sun 10 Jan, 7:30 pm GMT" or "next date coming soon" | Hero, CTA blocks |
| `{{YEAR}}` | System: current year | "2027" | Footer |

## 6. Config shapes the content depends on (web-developer implements)

```ts
// src/config/commerce.ts
export type Currency = 'USD' | 'GBP';                      // 'CAD' | 'AUD' added later without content changes
type Price = { amount?: number; from?: number; to?: number; period?: 'month'; per_session?: number };
export const PRICES: Record<OfferId, Partial<Record<Currency, Price>>> = {
  'discovery-call':   { USD: { amount: 0 },   GBP: { amount: 0 } },
  'intro-session':    { USD: { amount: 45 },  GBP: { amount: 35 } },
  'standard-session': { USD: { amount: 85 },  GBP: { amount: 65 } },
  // each programme-* offer:
  'programme-calm-sleep': { USD: { amount: 450, per_session: 75 }, GBP: { amount: 350, per_session: 58 } },
  'membership':       { USD: { amount: 25, period: 'month' }, GBP: { amount: 20, period: 'month' } },
  'workshop':         { USD: { from: 500, to: 750 }, GBP: { from: 400, to: 600 } },
};
type Checkout = { provider: 'cal' | 'paypal' | 'razorpay' | 'form'; url: string };   // 'SETUP:…' = not yet configured
export const CHECKOUT: Record<OfferId, Partial<Record<Currency, Checkout>>>;
// Cal.com event slugs (one per currency for paid events — Cal.com prices are single-currency):
//   discovery-call · intro-session-usd · intro-session-gbp · standard-session-usd · standard-session-gbp
// Programmes: one PayPal hosted button per currency (programme-usd, programme-gbp), track passed as item/custom field.
// Membership: one PayPal subscription plan per currency. Workshop: provider 'form' → /workshops/#enquiry.
// Return URLs: /thank-you/booking/?offer=<id>&cur=<USD|GBP> and /thank-you/purchase/?offer=<id>&cur=<…>
```

```ts
// src/config/features.ts
export const FEATURES = { courses: false, testimonials: false, metaPixel: false, clarity: false,
  currencies: { CAD: false, AUD: false } } as const;
```

`src/config/images.ts` maps every `IMAGE_KEYS` entry to a file in `src/assets/`. Placeholders are abstract/landscape images only — never a stock face presented as the healer.

## 7. Fixtures vs real content

| Command | Reads | Who relies on it |
| --- | --- | --- |
| `npm run build:fixtures` (`CONTENT_SOURCE=fixtures`) | `fixtures/content/**` — web-developer's sample: all 23 pages, all 9 offers, ≥ 6 FAQs, 2 future events, 1 testimonial marked SAMPLE, 2 blog posts; tokens left unresolved | web-developer (phase 2) |
| `npm run build` | `src/content/**` — real copy | qa-integrator (phase 3), deploy |

## 8. Minimal examples

```md
---  # src/content/pages/home.md
template: standard
seo: { title: "Pranic healing online for stress, calm and sleep", description: "Distance energy-healing sessions and 6-week programmes with {{HEALER_NAME}}, booked in your time zone and paid in your currency." }
hero:
  h1: "Calm, clarity and better sleep — from wherever you are"
  subhead: "Online pranic healing sessions with {{HEALER_NAME}}, {{CERT_LEVEL}}. Start with a free 15-minute call."
  image: hero-calm
  primary_cta: { label: "Book a free call", href: "/book/", cta_id: book_discovery, offer_id: discovery-call }
  secondary_cta: { label: "Join the free meditation", href: "/free-meditation/", cta_id: join_meditation }
blocks:
  - { type: offers, heading: "Ways to work together", offer_ids: [intro-session, programme-calm-sleep, membership] }
  - { type: next_event, heading: "Next free group meditation: {{NEXT_MEDITATION}}" }
  - { type: disclaimer_note }
founder_confirm: ["Hero names certification level — confirm wording with IIS"]
---
```

```md
---  # src/content/offers/programme-calm-sleep.md
name: "Calm and sleep reset"
kind: programme
track: calm-sleep
slug: calm-and-sleep
summary: "Six weekly sessions and a simple daily practice to help you unwind and rest."
duration: "6 weeks · 6 × 60 min"
format: video-or-distance
includes: ["6 one-to-one sessions", "A 10-minute daily practice", "Notes kept between sessions"]
outcomes: ["Feel calmer day to day", "Wind down more easily at night"]
who_for: "Busy people who feel wired, tired or stuck in worry."
cta_label: "Start with a free call"
order: 10
seo: { title: "6-week calm and sleep energy healing programme", description: "Six online pranic healing sessions plus a daily practice to support calm and rest. {{PRICE:programme-calm-sleep}}, booked in your time zone." }
---
## Week by week
…
```

```md
---  # src/content/events/2027-01-10-free-meditation.md
title: "Free online group meditation"
kind: free-meditation
start: "2027-01-10T19:30:00+05:30"
duration_min: 45
summary: "A guided group meditation on Google Meet. Free, cameras optional."
founder_confirm: ["Date and time placeholder — founder to set monthly schedule"]
---
```

## Change log

| Date | Change | Raised by |
| --- | --- | --- |
| 2026-12-22 | Offers are keyed by filename, not frontmatter `slug` (Astro's glob loader uses `slug` as the entry id). Schema text unchanged. | web-developer |
| 2026-12-22 | Forms send hidden `lead_market`; thank-you redirects append `form` and `lid` so `generate_lead` dedupes. | web-developer |
| 2026-12-22 | Added founder tokens `UK_REP_NAME`, `UK_REP_ADDRESS`, `UK_REP_EMAIL`, `MN_OUCAHCP_ADDRESS`, `MN_OUCAHCP_PHONE` (§5, `site/src/config/founder.json`) for compliance-01 H-2/H-3. | qa-integrator (PM request) |
| 2026-12-22 | design-02 (CRO blueprint): hero `risk_line`, `secondary_link`; new blocks `trust_strip` {variant}, `infographic` {key, heading, caption?, variant?, cta?}, `split` {heading, body?, bullets[], image, side, cta?, link?}; `offers.variant: compact`, `offers.offer_ctas[]`, `offers.link`; `outcomes.variant` (cards/grid4/four); `text.bullets[]`, `text.cta`; `booking_embed.offer_ids[]` (tabs) + `aside_heading/aside_bullets/aside_meta`; offer `tag`; `IMAGE_KEYS` += `lp-stress-hero`, `diaspora-call`, `session-setup`; text-link labels ≤ 60 chars. See `site/src/content.config.ts`. | ui-designer (PM grant) |
