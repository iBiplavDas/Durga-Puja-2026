// Implemented verbatim from docs/04-content-contract.md §3. Do not edit without a PM-approved contract change.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { OFFER_IDS, CTA_IDS, FORM_IDS, IMAGE_KEYS, FAQ_CATEGORIES, INFOGRAPHIC_KEYS, TRUST_VARIANTS } from './config/ids';

const ROOT = process.env.CONTENT_SOURCE === 'fixtures' ? './fixtures/content' : './src/content';
const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `${ROOT}/${dir}` });

const cta = z.object({
  label: z.string().max(32),
  href: z.string().regex(/^(\/|#|https:\/\/)/),          // root-relative with trailing slash, anchor, or https
  cta_id: z.enum(CTA_IDS),
  offer_id: z.enum(OFFER_IDS).optional(),
});
// design-02: text links (hero secondary_link, split/offers/infographic links) allow longer labels than buttons.
const link = cta.extend({ label: z.string().max(60) });
const item = z.object({ title: z.string().max(40), body: z.string().max(220) });

const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), heading: z.string().max(70).optional(), body: z.string().max(2000),
    bullets: z.array(z.string().max(120)).max(6).optional(), cta: cta.optional() }),          // design-02: bullets, cta
  z.object({ type: z.literal('outcomes'), heading: z.string().max(70),
    items: z.array(item.extend({ icon: z.enum(['calm','sleep','heart','clarity','spirit','shield']).optional() })).min(2).max(6),
    variant: z.enum(['cards','grid4','four']).optional() }),                                   // design-02: P7 grid4, four-outcomes
  z.object({ type: z.literal('steps'), heading: z.string().max(70), items: z.array(item).min(2).max(5) }),
  z.object({ type: z.literal('offers'), heading: z.string().max(70), intro: z.string().max(240).optional(),
    offer_ids: z.array(z.enum(OFFER_IDS)).min(1),
    variant: z.enum(['cards','compact']).optional(),                                          // design-02: compact = pricing table
    offer_ctas: z.array(cta).max(6).optional(), link: link.optional() }),                     // per-offer CTA (matched by offer_id), text link under
  z.object({ type: z.literal('faq'), heading: z.string().max(70),
    category: z.enum(FAQ_CATEGORIES).optional(), faq_ids: z.array(z.string()).optional() }),   // neither = all
  z.object({ type: z.literal('lead_form'), form_id: z.enum(FORM_IDS), heading: z.string().max(70),
    body: z.string().max(300).optional(), submit_label: z.string().max(28) }),
  z.object({ type: z.literal('next_event'), heading: z.string().max(70), body: z.string().max(300).optional() }),
  z.object({ type: z.literal('booking_embed'), offer_id: z.enum(['discovery-call','intro-session','standard-session']),
    offer_ids: z.array(z.enum(['discovery-call','intro-session','standard-session'])).max(3).optional(),   // design-02: tabs (first = default)
    aside_heading: z.string().max(70).optional(), aside_bullets: z.array(z.string().max(120)).max(6).optional(),
    aside_meta: z.string().max(80).optional() }),
  z.object({ type: z.literal('trust_strip'), variant: z.enum(TRUST_VARIANTS).default('default') }),         // design-02 P2
  z.object({ type: z.literal('infographic'), key: z.enum(INFOGRAPHIC_KEYS), heading: z.string().max(70),    // design-02 P3
    caption: z.string().max(240).optional(), variant: z.enum(['full','compact','programme']).optional(), cta: link.optional() }),
  z.object({ type: z.literal('split'), heading: z.string().max(70), body: z.string().max(600).optional(),    // design-02 P4
    bullets: z.array(z.string().max(120)).max(5).default([]), image: z.enum(IMAGE_KEYS), side: z.enum(['left','right']).default('right'),
    cta: cta.optional(), link: link.optional() }),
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
    risk_line: z.string().max(120).optional(),                                                // design-02 P1
    secondary_link: link.optional(),                                                           // design-02 P1: text link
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
  tag: z.string().max(24).optional(),                                                     // design-02 P5: "Best first step", "Free"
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
