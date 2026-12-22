// Hand-written JSON-LD helpers (docs/02 §1). No LocalBusiness, no AggregateRating — ever.
import { CURRENCIES, PRICES } from '../config/commerce.ts';
import type { OfferId } from '../config/ids.ts';
import { rt } from './tokens.ts';
import { SITE_ROOT as SITE_URL, absolute } from './site.ts';

type Json = Record<string, unknown>;
const orgId = `${SITE_URL}/#organization`;
const personId = `${SITE_URL}/#healer`;

export function organization(logo?: string): Json {
  return { '@context': 'https://schema.org', '@type': 'Organization', '@id': orgId, name: rt('{{PRACTICE_NAME}}'), url: SITE_URL + '/', ...(logo ? { logo } : {}),
    founder: { '@id': personId }, areaServed: ['US', 'GB'] };
}
export function website(): Json {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: rt('{{PRACTICE_NAME}}'), url: SITE_URL + '/', publisher: { '@id': orgId } };
}
export function person(image?: string): Json {
  return { '@context': 'https://schema.org', '@type': 'Person', '@id': personId, name: rt('{{HEALER_NAME}}'), jobTitle: rt('{{CERT_LEVEL}}'),
    knowsLanguage: rt('{{LANGUAGES}}'), worksFor: { '@id': orgId }, url: absolute('/about/'), ...(image ? { image } : {}) };
}
export function service(o: { id: OfferId; name: string; summary: string; url: string }): Json {
  const offers = CURRENCIES.flatMap((cur): Json[] => {
    const p = PRICES[o.id][cur];
    if (!p) return [];
    const base = { '@type': 'Offer', priceCurrency: cur, url: absolute(o.url), availability: 'https://schema.org/OnlineOnly' };
    if (p.from != null) return [{ ...base, '@type': 'AggregateOffer', lowPrice: p.from, highPrice: p.to ?? p.from }];
    return [{ ...base, price: p.amount ?? 0 }];
  });
  return { '@context': 'https://schema.org', '@type': 'Service', name: rt(o.name), description: rt(o.summary), serviceType: 'Online energy-healing session',
    provider: { '@id': orgId }, areaServed: ['US', 'GB'], url: absolute(o.url), offers };
}
export function faqPage(items: { q: string; a: string }[]): Json {
  return { '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: rt(i.q), acceptedAnswer: { '@type': 'Answer', text: rt(i.a) } })) };
}
export function blogPosting(p: { title: string; description: string; url: string; published: Date; updated?: Date; author: string; image?: string }): Json {
  return { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: rt(p.title), description: rt(p.description), url: absolute(p.url),
    mainEntityOfPage: absolute(p.url), datePublished: p.published.toISOString(), dateModified: (p.updated ?? p.published).toISOString(),
    author: { '@type': 'Person', name: rt(p.author) }, publisher: { '@id': orgId }, ...(p.image ? { image: p.image } : {}) };
}
export function breadcrumbs(items: { name: string; url: string }[]): Json {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: rt(i.name), item: absolute(i.url) })) };
}
/** Safe for embedding inside <script type="application/ld+json">. */
export const ldString = (j: Json) => JSON.stringify(j).replace(/</g, '\\u003c');
