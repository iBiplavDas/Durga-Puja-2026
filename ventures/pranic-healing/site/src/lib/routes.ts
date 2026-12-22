// Page id → URL (docs/01 §4, docs/04 §2). Plain TS so astro.config.mjs and scripts can use it.
import type { PageId } from '../config/ids.ts';

const SPECIAL: Partial<Record<PageId, string>> = {
  home: '/',
  'lp-stress-relief': '/lp/stress-relief/',
  'lp-pranic-healing-online': '/lp/pranic-healing-online/',
  'thank-you-meditation': '/thank-you/meditation/',
  'thank-you-download': '/thank-you/download/',
  'thank-you-booking': '/thank-you/booking/',
  'thank-you-purchase': '/thank-you/purchase/',
  'thank-you-contact': '/thank-you/contact/',
  'not-found': '/404',
};

export function pageRoute(id: PageId): string {
  return SPECIAL[id] ?? `/${id}/`;
}

/** Path segment for the [...path] catch-all route (undefined = site root). */
export function pageParam(id: PageId): string | undefined {
  const r = pageRoute(id);
  return r === '/' ? undefined : r.replace(/^\/|\/$/g, '');
}

export const programmeRoute = (slug: string) => `/programmes/${slug}/`;
export const blogRoute = (slug: string) => `/blog/${slug}/`;

/** Routes that must never be indexed, whatever the content says. */
export const isForcedNoindex = (path: string) =>
  path.startsWith('/lp/') || path.startsWith('/thank-you/') || path === '/404' || path === '/404/';
