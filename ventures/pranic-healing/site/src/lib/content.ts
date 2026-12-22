// Loads every collection once per build and enforces the build-time checks in docs/04 §3:
// all PAGE_IDS/OFFER_IDS present and nothing extra, faq_ids resolve, no unknown {{TOKENS}},
// internal hrefs and markdown links resolve to a built route, and (STRICT_PLACEHOLDERS=1) no placeholders left.
import { getCollection, type CollectionEntry } from 'astro:content';
import { PAGE_IDS, OFFER_IDS, type PageId, type OfferId } from '../config/ids.ts';
import { CHECKOUT, isConfigured } from '../config/commerce.ts';
import { classifyToken, isResolved, tokensIn, type TokenCtx } from './tokens.ts';
import { pageRoute, programmeRoute, blogRoute } from './routes.ts';
import { isPlaceholderOrigin, SITE_URL } from './site.ts';

export type Page = CollectionEntry<'pages'>;
export type Offer = CollectionEntry<'offers'>;
export type Faq = CollectionEntry<'faqs'>;
export type Post = CollectionEntry<'blog'>;
export type Testimonial = CollectionEntry<'testimonials'>;

export type SiteContent = {
  pages: Map<PageId, Page>;
  offers: Map<OfferId, Offer>;
  programmes: Offer[];
  faqs: Faq[];
  posts: Post[];
  testimonials: Testimonial[];
  ctx: TokenCtx;
  routes: Set<string>;
};

const STATIC_FILES = ['/downloads/guided-meditation.mp3', '/api/lead', '/robots.txt', '/sitemap-index.xml'];

function strings(value: unknown, out: { key: string; value: string }[] = [], key = ''): { key: string; value: string }[] {
  if (typeof value === 'string') out.push({ key, value });
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out, key));
  else if (value && typeof value === 'object' && !(value instanceof Date)) {
    for (const [k, v] of Object.entries(value)) if (k !== 'founder_confirm') strings(v, out, k);
  }
  return out;
}

const fileId = (filePath?: string) => filePath?.split('/').pop()?.replace(/\.md$/, '');

async function load(): Promise<SiteContent> {
  const [pages, rawOffers, faqs, events, testimonials, blog] = await Promise.all([
    getCollection('pages'), getCollection('offers'), getCollection('faqs'),
    getCollection('events'), getCollection('testimonials'), getCollection('blog'),
  ]);
  // Astro's glob loader uses a frontmatter `slug` as the entry id; programme offers carry `slug`
  // (their URL), so offer ids are taken from the filename, as docs/04 §1 defines.
  const offers = rawOffers.map((o) => ({ ...o, id: fileId(o.filePath) ?? o.id }));
  const errors: string[] = [];
  const unresolved = new Set<string>();

  const pageIds = new Set(pages.map((p) => p.id));
  for (const id of PAGE_IDS) if (!pageIds.has(id)) errors.push(`pages: required page "${id}.md" is missing`);
  for (const id of pageIds) if (!(PAGE_IDS as readonly string[]).includes(id)) errors.push(`pages: "${id}.md" is not in PAGE_IDS`);
  const offerIds = new Set(offers.map((o) => o.id));
  for (const id of OFFER_IDS) if (!offerIds.has(id)) errors.push(`offers: required offer "${id}.md" is missing`);
  for (const id of offerIds) if (!(OFFER_IDS as readonly string[]).includes(id)) errors.push(`offers: "${id}.md" is not in OFFER_IDS`);

  const posts = blog.filter((p) => !p.data.draft).sort((a, b) => +b.data.published - +a.data.published);
  const programmes = offers.filter((o) => o.data.kind === 'programme' && o.data.visible).sort((a, b) => a.data.order - b.data.order);
  const slugs = new Set<string>();
  for (const p of programmes) {
    if (slugs.has(p.data.slug!)) errors.push(`offers/${p.id}: duplicate slug "${p.data.slug}"`);
    slugs.add(p.data.slug!);
  }

  const routes = new Set<string>([
    ...PAGE_IDS.filter((id) => id !== 'not-found').map(pageRoute),
    ...programmes.map((p) => programmeRoute(p.data.slug!)),
    ...posts.map((p) => blogRoute(p.id)),
    ...STATIC_FILES,
  ]);
  const faqIds = new Set(faqs.map((f) => f.id));

  const check = (where: string, data: unknown, body: string | undefined) => {
    for (const { key, value } of strings(data)) {
      for (const t of tokensIn(value)) {
        if (classifyToken(t) === 'unknown') errors.push(`${where}: unknown token {{${t}}}`);
        else if (!isResolved(t)) unresolved.add(`{{${t}}}`);
      }
      if (key === 'href' && value.startsWith('/')) {
        const path = value.split(/[?#]/)[0];
        if (!routes.has(path)) errors.push(`${where}: href "${value}" does not resolve to a built route`);
      }
    }
    if (body) {
      for (const t of tokensIn(body)) {
        if (classifyToken(t) === 'unknown') errors.push(`${where}: unknown token {{${t}}} in body`);
        else if (!isResolved(t)) unresolved.add(`{{${t}}}`);
      }
      for (const m of body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
        const path = m[1].split(/[?#]/)[0];
        if (!routes.has(path)) errors.push(`${where}: markdown link "${m[1]}" does not resolve to a built route`);
      }
    }
  };

  for (const p of pages) {
    check(`pages/${p.id}`, p.data, p.body);
    for (const b of p.data.blocks) {
      if (b.type === 'faq') for (const f of b.faq_ids ?? []) if (!faqIds.has(f)) errors.push(`pages/${p.id}: faq_ids "${f}" not found`);
    }
  }
  for (const o of offers) check(`offers/${o.id}`, o.data, o.body);
  for (const f of faqs) check(`faqs/${f.id}`, f.data, f.body);
  for (const e of events) check(`events/${e.id}`, e.data, e.body);
  for (const t of testimonials) check(`testimonials/${t.id}`, t.data, t.body);
  for (const b of posts) check(`blog/${b.id}`, b.data, b.body);

  // Tokens the layout/JSON-LD use directly (not from content).
  for (const t of ['PRACTICE_NAME', 'CONTACT_EMAIL', 'BUSINESS_LEGAL_NAME', 'HEALER_NAME', 'CERT_LEVEL', 'LANGUAGES']) if (!isResolved(t)) unresolved.add(`{{${t}}}`);
  if (process.env.STRICT_PLACEHOLDERS === '1') {
    if (unresolved.size) errors.push(`STRICT_PLACEHOLDERS: unresolved tokens ${[...unresolved].join(', ')} (fill src/config/founder.json)`);
    for (const [offer, byCur] of Object.entries(CHECKOUT)) {
      for (const [cur, c] of Object.entries(byCur)) if (c && !isConfigured(c.url)) errors.push(`STRICT_PLACEHOLDERS: checkout ${offer}/${cur} is "${c.url}" (src/config/commerce.ts)`);
    }
    if (isPlaceholderOrigin) errors.push(`STRICT_PLACEHOLDERS: canonical origin is ${SITE_URL} — set DOMAIN in founder.json or SITE_URL`);
  }
  if (errors.length) throw new Error(`Content validation failed (${errors.length}):\n  - ${errors.join('\n  - ')}`);

  const now = Date.now();
  const next = events
    .filter((e) => e.data.kind === 'free-meditation' && e.data.status === 'scheduled' && Date.parse(e.data.start) > now)
    .sort((a, b) => Date.parse(a.data.start) - Date.parse(b.data.start))[0];

  return {
    pages: new Map(pages.map((p) => [p.id as PageId, p])),
    offers: new Map(offers.map((o) => [o.id as OfferId, o])),
    programmes,
    faqs: [...faqs].sort((a, b) => a.data.order - b.data.order),
    posts,
    testimonials: testimonials.filter((t) => t.data.compliance_approved),
    ctx: { nextMeditation: next ? { id: next.id, start: next.data.start, title: next.data.title } : undefined },
    routes,
  };
}

let cache: Promise<SiteContent> | undefined;
export const getSiteContent = () => (cache ??= load());

export async function getPage(id: PageId): Promise<Page> {
  const c = await getSiteContent();
  const p = c.pages.get(id);
  if (!p) throw new Error(`page ${id} missing`);
  return p;
}
