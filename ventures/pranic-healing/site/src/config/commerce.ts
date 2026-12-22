// Prices and checkout links (docs/04 §6, charter rule 4). The ONLY place prices live.
// A checkout url starting with "SETUP:" is not configured yet: the site falls back to an internal page,
// `npm run placeholders` lists it, and STRICT_PLACEHOLDERS=1 fails the build.
import type { OfferId } from './ids.ts';

export type Currency = 'USD' | 'GBP';                      // 'CAD' | 'AUD' added later without content changes
export const CURRENCIES: readonly Currency[] = ['USD', 'GBP'];
export const CURRENCY_SYMBOL: Record<Currency, string> = { USD: '$', GBP: '£' };

export type Price = { amount?: number; from?: number; to?: number; period?: 'month'; per_session?: number };
const PROGRAMME: Partial<Record<Currency, Price>> = { USD: { amount: 450, per_session: 75 }, GBP: { amount: 350, per_session: 58.33 } };

export const PRICES: Record<OfferId, Partial<Record<Currency, Price>>> = {
  'discovery-call':          { USD: { amount: 0 },   GBP: { amount: 0 } },
  'intro-session':           { USD: { amount: 45 },  GBP: { amount: 35 } },
  'standard-session':        { USD: { amount: 85 },  GBP: { amount: 65 } },
  'programme-calm-sleep':    PROGRAMME,
  'programme-relationships': PROGRAMME,
  'programme-clarity':       PROGRAMME,
  'programme-meditation':    PROGRAMME,
  'membership':              { USD: { amount: 25, period: 'month' }, GBP: { amount: 20, period: 'month' } },
  'workshop':                { USD: { from: 500, to: 750 }, GBP: { from: 400, to: 600 } },
};

export type Checkout = { provider: 'cal' | 'paypal' | 'razorpay' | 'form'; url: string };
const CAL = 'https://cal.com/YOUR-CAL-USERNAME';
const programme: Partial<Record<Currency, Checkout>> = {
  USD: { provider: 'paypal', url: 'SETUP:https://www.paypal.com/ncp/payment/PROGRAMME-USD-BUTTON-ID' },
  GBP: { provider: 'paypal', url: 'SETUP:https://www.paypal.com/ncp/payment/PROGRAMME-GBP-BUTTON-ID' },
};
// Cal.com event slugs: discovery-call · intro-session-usd/-gbp · standard-session-usd/-gbp (single-currency prices).
export const CHECKOUT: Record<OfferId, Partial<Record<Currency, Checkout>>> = {
  'discovery-call':   { USD: { provider: 'cal', url: `SETUP:${CAL}/discovery-call` }, GBP: { provider: 'cal', url: `SETUP:${CAL}/discovery-call` } },
  'intro-session':    { USD: { provider: 'cal', url: `SETUP:${CAL}/intro-session-usd` }, GBP: { provider: 'cal', url: `SETUP:${CAL}/intro-session-gbp` } },
  'standard-session': { USD: { provider: 'cal', url: `SETUP:${CAL}/standard-session-usd` }, GBP: { provider: 'cal', url: `SETUP:${CAL}/standard-session-gbp` } },
  'programme-calm-sleep': programme,
  'programme-relationships': programme,
  'programme-clarity': programme,
  'programme-meditation': programme,
  'membership': {
    USD: { provider: 'paypal', url: 'SETUP:https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-MEMBERSHIP-USD' },
    GBP: { provider: 'paypal', url: 'SETUP:https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-MEMBERSHIP-GBP' },
  },
  'workshop': { USD: { provider: 'form', url: '/workshops/#enquiry' }, GBP: { provider: 'form', url: '/workshops/#enquiry' } },
};
// Return URLs to configure in Cal.com / PayPal:
//   /thank-you/booking/?offer=<id>&cur=<USD|GBP>&uid={uid}    /thank-you/purchase/?offer=<id>&cur=<USD|GBP>&tx={tx}

export const isConfigured = (url: string) => !url.startsWith('SETUP:');

/** Href to use for an offer's checkout in a currency, falling back to an internal page while unconfigured. */
export function checkoutHref(offer: OfferId, cur: Currency): string {
  const c = CHECKOUT[offer][cur];
  if (!c) return '/contact/';
  if (isConfigured(c.url)) return c.url;
  return c.provider === 'cal' ? '/book/' : '/contact/';
}

/** Conversion value for analytics (docs/05 §2). Discovery call uses the agreed proxy value. */
export function conversionValue(offer: OfferId, cur: Currency): number {
  if (offer === 'discovery-call') return cur === 'GBP' ? 30 : 40;
  const p = PRICES[offer][cur];
  return p?.amount ?? p?.from ?? 0;
}

export function formatPrice(offer: OfferId, cur: Currency, variant?: 'per_session'): string {
  const p = PRICES[offer][cur];
  if (!p) return '';
  const s = CURRENCY_SYMBOL[cur];
  if (variant === 'per_session') return p.per_session != null ? `${s}${p.per_session}` : '';
  if (p.from != null) return `from ${s}${p.from}`;
  if (p.amount === 0) return 'Free';
  if (p.amount == null) return '';
  return p.period === 'month' ? `${s}${p.amount} a month` : `${s}${p.amount}`;
}
