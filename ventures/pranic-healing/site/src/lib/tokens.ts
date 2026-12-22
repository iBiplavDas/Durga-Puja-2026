// {{TOKEN}} placeholders (docs/04 §5). Unknown names fail the build; unresolved founder facts render highlighted.
import founder from '../config/founder.json';
import { OFFER_IDS, type OfferId } from '../config/ids.ts';
import { CURRENCIES, formatPrice } from '../config/commerce.ts';

export const TOKEN_RE = /\{\{([^{}]*)\}\}/g;
export type FounderKey = keyof typeof founder;
export const FOUNDER_KEYS = Object.keys(founder) as FounderKey[];
const SYSTEM = new Set(['NEXT_MEDITATION', 'YEAR']);

export type TokenKind = 'founder' | 'price' | 'system' | 'unknown';

export function classifyToken(name: string): TokenKind {
  if ((FOUNDER_KEYS as string[]).includes(name)) return 'founder';
  if (SYSTEM.has(name)) return 'system';
  const m = /^PRICE:([a-z0-9-]+)(:per_session)?$/.exec(name);
  if (m && (OFFER_IDS as readonly string[]).includes(m[1])) return 'price';
  return 'unknown';
}

export function tokensIn(text: string): string[] {
  return [...text.matchAll(TOKEN_RE)].map((m) => m[1]);
}

export const founderValue = (key: FounderKey): string => {
  const v = (founder as Record<string, string>)[key] ?? '';
  // founder values may reference other founder tokens once, e.g. "hello@{{DOMAIN}}"
  return v.replace(TOKEN_RE, (_m, k: string) => (founder as Record<string, string>)[k] ?? '');
};
export const isResolved = (key: string) => classifyToken(key) !== 'founder' || founderValue(key as FounderKey).trim() !== '';

export type NextEvent = { id: string; start: string; title: string } | undefined;
export type TokenCtx = { nextMeditation?: NextEvent };

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Build-time fallback label (visitor's own time zone is applied client-side). */
export function eventLabel(start: string): string {
  const d = new Date(start);
  const fmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Europe/London', timeZoneName: 'short' });
  return fmt.format(d).replace(',', '');
}

function priceParts(name: string) {
  const [, offer, variant] = name.split(':') as [string, OfferId, string | undefined];
  return { offer, variant: variant === 'per_session' ? ('per_session' as const) : undefined };
}

function replaceOne(name: string, ctx: TokenCtx, html: boolean): string {
  const kind = classifyToken(name);
  if (kind === 'unknown') throw new Error(`Unknown placeholder token {{${name}}}`);
  if (kind === 'founder') {
    const v = founderValue(name as FounderKey);
    if (v) return html ? esc(v) : v;
    return html ? `<mark class="ph" title="Founder input needed">[${name}]</mark>` : `[${name}]`;
  }
  if (kind === 'price') {
    const { offer, variant } = priceParts(name);
    if (!html) return CURRENCIES.map((c) => formatPrice(offer, c, variant)).join(' / ');
    return `<span class="price">${CURRENCIES.map((c) => `<span data-cur="${c}">${esc(formatPrice(offer, c, variant))}</span>`).join('')}</span>`;
  }
  if (name === 'YEAR') return String(new Date().getFullYear());
  // NEXT_MEDITATION
  const ev = ctx.nextMeditation;
  if (!ev) return 'next date coming soon';
  const label = eventLabel(ev.start);
  return html ? `<time datetime="${esc(ev.start)}" data-local-time>${esc(label)}</time>` : label;
}

/** Plain-text string (titles, meta, JSON-LD, attributes). */
export function rt(s: string | undefined, ctx: TokenCtx = {}): string {
  if (!s) return '';
  return s.replace(TOKEN_RE, (_m, name: string) => replaceOne(name, ctx, false));
}

/** HTML-safe string with tokens rendered (price spans, highlighted placeholders). */
export function rh(s: string | undefined, ctx: TokenCtx = {}): string {
  if (!s) return '';
  return esc(s).replace(TOKEN_RE, (_m, name: string) => replaceOne(name, ctx, true));
}

/** Tokens inside already-rendered markdown HTML. */
export function rhHtml(html: string, ctx: TokenCtx = {}): string {
  return html.replace(TOKEN_RE, (_m, name: string) => replaceOne(name, ctx, true));
}
