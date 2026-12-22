// Single canonical origin (pattern from the reference repo, with a launch guard in content.ts).
// DEPLOY_TARGET=pages → preview build for https://pujoparikramaguide.in/healing/ (GitHub Pages, static only).
import { founderValue } from './tokens.ts';

export const DEPLOY_TARGET: 'cloudflare' | 'pages' = process.env.DEPLOY_TARGET === 'pages' ? 'pages' : 'cloudflare';
/** Preview mode: noindex/nofollow, no tracking, forms and bookings switched off. */
export const PREVIEW = DEPLOY_TARGET === 'pages' || process.env.PREVIEW_MODE === '1';
export const PAGES_ORIGIN = (process.env.PAGES_SITE_URL || 'https://pujoparikramaguide.in').replace(/\/$/, '');
export const PAGES_BASE = '/healing';
/** Path prefix for every internal URL ('' on Cloudflare). Relative links are prefixed by scripts/rewrite-base.mjs. */
export const BASE_PATH = DEPLOY_TARGET === 'pages' ? PAGES_BASE : '';

const domain = founderValue('DOMAIN').trim();
export const SITE_URL = DEPLOY_TARGET === 'pages'
  ? PAGES_ORIGIN
  : (process.env.SITE_URL || (domain ? `https://${domain}` : 'https://example.com')).replace(/\/$/, '');
export const isPlaceholderOrigin = SITE_URL === 'https://example.com';
export const absolute = (path: string) => {
  const p = BASE_PATH && !path.startsWith(BASE_PATH + '/') && path.startsWith('/') ? BASE_PATH + path : path;
  return new URL(p, SITE_URL + '/').toString();
};
/** Root URL of the site, including the base path. */
export const SITE_ROOT = SITE_URL + BASE_PATH;
