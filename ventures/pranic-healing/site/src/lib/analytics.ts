// Client-side tracking, consent, currency and attribution (docs/05 §1–4).
// Every dataLayer push goes through track(). Event names are fixed by the tracking contract.
import { ANALYTICS } from '../config/analytics.ts';
import { FEATURES } from '../config/features.ts';
import { conversionValue, type Currency } from '../config/commerce.ts';
import { OFFER_IDS, FORM_IDS, type OfferId, type FormId } from '../config/ids.ts';

export const EVENTS = ['cta_click', 'booking_start', 'booking_complete', 'begin_checkout', 'purchase', 'generate_lead',
  'audio_download', 'faq_open', 'contact_click', 'currency_change', 'consent_update'] as const;
export type EventName = (typeof EVENTS)[number];

type Consent = { v: number; analytics: boolean; marketing: boolean; ts: string };
declare global {
  interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void; clarity?: unknown; fbq?: unknown }
}

const CONSENT_KEY = 'ph_consent';
const CURRENCY_KEY = 'ph_currency';
const ATTR_KEY = 'ph_attr';
const ATTR_FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

const isOffer = (v: string | null | undefined): v is OfferId => !!v && (OFFER_IDS as readonly string[]).includes(v);
const isForm = (v: string | null | undefined): v is FormId => !!v && (FORM_IDS as readonly string[]).includes(v);
const store = (s: Storage, k: string, v?: string) => { try { if (v === undefined) return s.getItem(k); s.setItem(k, v); } catch { /* storage blocked */ } return null; };

export function getCurrency(): Currency {
  return document.documentElement.dataset.currency === 'GBP' ? 'GBP' : 'USD';
}
const pageType = () => document.body?.dataset.pageType ?? 'unknown';
const timezone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } };

export function leadMarket(): 'us' | 'uk' | 'other' {
  if (getCurrency() === 'GBP') return 'uk';
  return timezone().startsWith('America/') ? 'us' : 'other';
}

export function track(event: EventName, params: Record<string, unknown> = {}): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_type: pageType(), currency: getCurrency(), ...params });
}

/* ---------- consent ---------- */
export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(store(localStorage, CONSENT_KEY) || 'null') as Consent | null;
    if (!c || c.v !== ANALYTICS.CONSENT_VERSION) return null;
    if (Date.now() - Date.parse(c.ts) > ANALYTICS.CONSENT_MAX_AGE_DAYS * 864e5) return null;
    return c;
  } catch { return null; }
}

function loadScript(src: string) {
  const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
}
function loadGated(c: Consent | null) {
  if (!c || document.body?.dataset.preview) return; // preview builds never load third-party tags
  // Compliance-01 I-5: withdrawing analytics consent stops a Clarity session that is already running.
  if (!c.analytics && typeof window.clarity === 'function') (window.clarity as (...a: unknown[]) => void)('consent', false);
  if (FEATURES.clarity && c.analytics && ANALYTICS.CLARITY_ID && !window.clarity) loadScript(`https://www.clarity.ms/tag/${ANALYTICS.CLARITY_ID}`);
  if (FEATURES.metaPixel && c.marketing && ANALYTICS.META_PIXEL_ID && !window.fbq) loadScript('https://connect.facebook.net/en_US/fbevents.js');
}

export function saveConsent(analytics: boolean, marketing: boolean): void {
  const c: Consent = { v: ANALYTICS.CONSENT_VERSION, analytics, marketing, ts: new Date().toISOString() };
  store(localStorage, CONSENT_KEY, JSON.stringify(c));
  const a = analytics ? 'granted' : 'denied', m = marketing ? 'granted' : 'denied';
  window.gtag?.('consent', 'update', { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m });
  track('consent_update', { analytics, marketing });
  if (marketing) captureAttribution(true);
  loadGated(c);
}

function initConsentBanner() {
  const banner = document.getElementById('consent-banner');
  if (!banner) return;
  const panel = banner.querySelector<HTMLElement>('[data-consent-panel]');
  const box = (name: string) => banner.querySelector<HTMLInputElement>(`input[name="${name}"]`);
  const close = () => { banner.hidden = true; };
  const open = (withSettings: boolean) => {
    const c = readConsent();
    if (box('analytics')) box('analytics')!.checked = !!c?.analytics;
    if (box('marketing')) box('marketing')!.checked = !!c?.marketing;
    if (panel) panel.hidden = !withSettings;
    banner.hidden = false;
  };
  banner.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-consent-action]');
    if (!t) return;
    const action = t.dataset.consentAction;
    if (action === 'accept') { saveConsent(true, true); close(); }
    else if (action === 'reject') { saveConsent(false, false); close(); }
    else if (action === 'settings') { if (panel) { panel.hidden = !panel.hidden; t.setAttribute('aria-expanded', String(!panel.hidden)); } }
    else if (action === 'save') { saveConsent(!!box('analytics')?.checked, !!box('marketing')?.checked); close(); }
  });
  document.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('[data-consent-open]')) { e.preventDefault(); open(true); }
  });
  const c = readConsent();
  if (!c) open(false); else loadGated(c);
}

/* ---------- currency ---------- */
export function setCurrency(to: Currency): void {
  const from = getCurrency();
  document.documentElement.dataset.currency = to;
  store(localStorage, CURRENCY_KEY, to);
  syncCurrencyButtons();
  if (from !== to) track('currency_change', { from, to });
}
function syncCurrencyButtons() {
  const cur = getCurrency();
  document.querySelectorAll<HTMLElement>('[data-currency-set]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.currencySet === cur)));
}

/* ---------- attribution ---------- */
type Attr = Partial<Record<(typeof ATTR_FIELDS)[number] | 'landing_page' | 'referrer' | 'gclid', string>>;
function captureAttribution(marketingGranted = !!readConsent()?.marketing) {
  const params = new URLSearchParams(location.search);
  let attr: Attr = {};
  try { attr = JSON.parse(store(sessionStorage, ATTR_KEY) || 'null') ?? {}; } catch { attr = {}; }
  const first = !attr.landing_page;
  if (first) {
    for (const f of ATTR_FIELDS) { const v = params.get(f); if (v) attr[f] = v.slice(0, 300); }
    attr.landing_page = (location.pathname + location.search).slice(0, 300);
    attr.referrer = document.referrer.slice(0, 300);
  }
  const gclid = params.get('gclid');
  if (gclid && marketingGranted && !attr.gclid) attr.gclid = gclid.slice(0, 300);
  store(sessionStorage, ATTR_KEY, JSON.stringify(attr));
  return attr;
}

/* ---------- lead forms ---------- */
const TZ_COUNTRY: [RegExp, string][] = [[/^Europe\/(London|Belfast)$/, 'GB'], [/^Europe\/Dublin$/, 'IE'], [/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina)$/, 'CA'],
  [/^America\//, 'US'], [/^Australia\//, 'AU'], [/^Asia\/(Kolkata|Calcutta)$/, 'IN'], [/^Pacific\/Auckland$/, 'NZ'], [/^Asia\/Dubai$/, 'AE'], [/^Asia\/Singapore$/, 'SG']];

function initForms(attr: Attr) {
  const tz = timezone();
  document.querySelectorAll<HTMLFormElement>('form[data-lead-form]').forEach((form) => {
    const set = (name: string, value: string) => { const el = form.elements.namedItem(name); if (el instanceof HTMLInputElement) el.value = value; };
    for (const [k, v] of Object.entries(attr)) if (v) set(k, v);
    set('timezone', tz);
    set('t', String(Date.now()));
    set('lead_market', leadMarket());
    const country = form.elements.namedItem('country');
    if (country instanceof HTMLSelectElement && !country.value) {
      const hit = TZ_COUNTRY.find(([re]) => re.test(tz));
      if (hit && [...country.options].some((o) => o.value === hit[1])) country.value = hit[1];
    }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.dataset.preview) { // preview: forms are switched off
        const s = form.querySelector<HTMLElement>('[data-form-status]');
        if (s) s.textContent = 'Preview — sign-ups and bookings are not open yet.';
        return;
      }
      set('lead_market', leadMarket());
      const status = form.querySelector<HTMLElement>('[data-form-status]');
      form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((el) => { el.textContent = ''; });
      form.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute('aria-invalid'));
      // design-03: client-side check + accessible error summary (labels in the summary link to each field).
      const summary = form.querySelector<HTMLElement>('[data-error-summary]');
      const showErrors = (errs: Record<string, string>) => {
        const items: string[] = [];
        for (const [field, msg] of Object.entries(errs)) {
          const slot = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
          if (slot) slot.textContent = msg;
          const input = form.elements.namedItem(field);
          if (input instanceof HTMLElement) { input.setAttribute('aria-invalid', 'true'); items.push(`<li><a href="#${input.id}">${msg}</a></li>`); }
        }
        if (summary) { summary.innerHTML = `<p><strong>Please check ${items.length === 1 ? 'this field' : 'these fields'}:</strong></p><ul>${items.join('')}</ul>`; summary.hidden = false; summary.focus(); }
        if (status) status.textContent = 'Please check the highlighted fields.';
      };
      if (summary) summary.hidden = true;
      const local: Record<string, string> = {};
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[required], select[required], textarea[required]').forEach((el) => {
        if (!el.name || el.type === 'checkbox' || el.closest('.hp')) return;
        if (!el.value.trim()) local[el.name] = `Please enter your ${(form.querySelector(`label[for="${el.id}"]`)?.textContent ?? el.name).replace(/\(optional\)/, '').trim().toLowerCase()}.`;
        else if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) local[el.name] = 'Please enter a valid email address.';
      });
      if (Object.keys(local).length) { showErrors(local); return; }
      const data: Record<string, string | boolean> = {};
      new FormData(form).forEach((v, k) => { data[k] = typeof v === 'string' ? v : ''; });
      form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((c) => { data[c.name] = c.checked; });
      const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true'); }
      if (status) status.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(data) });
        const json = (await res.json().catch(() => ({}))) as { ok?: boolean; redirect?: string; errors?: Record<string, string> };
        if (res.ok && json.ok && json.redirect) { location.assign(json.redirect); return; }
        if (res.status === 422 && json.errors) {
          showErrors(json.errors);
        } else if (status) status.textContent = 'Sorry, something went wrong on our side. Please try again in a moment.';
      } catch {
        form.submit(); // network/JS problem: fall back to the no-JS form post
        return;
      } finally { if (btn) { btn.disabled = false; btn.classList.remove('is-loading'); btn.removeAttribute('aria-busy'); } }
    });
  });
}

/* ---------- early-start request before programme / membership payment (compliance-01 H-4) ---------- */
function initEarlyStart() {
  const boxFor = (a: HTMLElement) => document.getElementById(a.dataset.earlyStartGated ?? '') as HTMLInputElement | null;
  const links = [...document.querySelectorAll<HTMLAnchorElement>('a[data-early-start-gated]')];
  const sync = () => links.forEach((a) => a.setAttribute('aria-disabled', String(!boxFor(a)?.checked)));
  document.querySelectorAll<HTMLInputElement>('[data-early-start-box]').forEach((b) => b.addEventListener('change', sync));
  sync();
  // Capture phase: an unticked box blocks navigation and every tracking push for that click.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-early-start-gated]');
    const box = a && boxFor(a);
    if (box && !box.checked) { e.preventDefault(); e.stopPropagation(); box.focus(); box.reportValidity?.(); }
  }, true);
}

/* ---------- clicks, FAQ, booking embed ---------- */
function initClicks() {
  document.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    const cta = el.closest<HTMLElement>('[data-cta-id]');
    if (cta) {
      const offer = cta.dataset.offerId;
      track('cta_click', { cta_id: cta.dataset.ctaId, cta_location: cta.dataset.ctaLocation ?? 'block', ...(isOffer(offer) ? { offer_id: offer } : {}) });
      const provider = cta.dataset.checkout;
      if (provider === 'cal') track('booking_start', { offer_id: isOffer(offer) ? offer : 'discovery-call', provider: 'cal' });
      else if ((provider === 'paypal' || provider === 'razorpay') && isOffer(offer)) {
        const cur = getCurrency();
        track('begin_checkout', { offer_id: offer, value: conversionValue(offer, cur), currency: cur, provider });
      }
    }
    const contact = el.closest<HTMLAnchorElement>('a[href^="https://wa.me"], a[href^="mailto:"]');
    if (contact) track('contact_click', { method: contact.href.startsWith('mailto:') ? 'email' : 'whatsapp' });
    const audio = el.closest<HTMLAnchorElement>('[data-audio-download]');
    if (audio) track('audio_download', { file_name: audio.getAttribute('href')?.split('/').pop() ?? '' });
    const cur = el.closest<HTMLElement>('[data-currency-set]');
    if (cur) setCurrency(cur.dataset.currencySet === 'GBP' ? 'GBP' : 'USD');
    const open = el.closest<HTMLElement>('[data-booking-open]');
    if (open) {
      const holder = open.closest<HTMLElement>('[data-booking]');
      const src = holder?.querySelector<HTMLAnchorElement>(`[data-cur="${getCurrency()}"] a, a[data-booking-link]`)?.href;
      if (holder && src && /^https:\/\//.test(src)) {
        e.preventDefault();
        const frame = document.createElement('iframe');
        frame.src = src + (src.includes('?') ? '&' : '?') + 'embed=true';
        frame.title = 'Booking calendar';
        frame.loading = 'lazy';
        frame.className = 'booking-frame';
        holder.querySelector('[data-booking-slot]')?.replaceChildren(frame);
        const offer = holder.dataset.offerId;
        track('booking_start', { offer_id: isOffer(offer) ? offer : 'discovery-call', provider: 'cal' });
      }
    }
  });
  document.addEventListener('toggle', (e) => {
    const d = e.target as HTMLDetailsElement;
    if (d instanceof HTMLDetailsElement && d.open && d.dataset.faqId) track('faq_open', { faq_id: d.dataset.faqId });
  }, true);
}

/* ---------- thank-you conversions (deduped) ---------- */
function once(key: string): boolean {
  const k = `ph_fired:${key}`;
  if (store(sessionStorage, k)) return false;
  store(sessionStorage, k, '1');
  return true;
}
function initThankYou() {
  const page = pageType();
  const q = new URLSearchParams(location.search);
  const minute = Math.floor(Date.now() / 60000);
  const offer = q.get('offer');
  const cur: Currency = (q.get('cur') ?? '').toUpperCase() === 'GBP' ? 'GBP' : (q.get('cur') ?? '').toUpperCase() === 'USD' ? 'USD' : getCurrency();
  if (page === 'thank-you-booking' && isOffer(offer)) {
    const uid = q.get('uid') ?? q.get('bookingUid') ?? '';
    if (once(`booking:${uid || offer + ':' + minute}`)) track('booking_complete', { offer_id: offer, value: conversionValue(offer, cur), currency: cur, ...(uid ? { booking_uid: uid } : {}) });
  } else if (page === 'thank-you-purchase' && isOffer(offer)) {
    const tx = q.get('tx') ?? q.get('subscription_id') ?? `${offer}-${minute}`;
    if (once(`purchase:${tx}`)) track('purchase', { offer_id: offer, value: conversionValue(offer, cur), currency: cur, transaction_id: tx });
  } else if (page.startsWith('thank-you-') && q.get('ok') === '1') {
    const defaults: Record<string, FormId> = { 'thank-you-meditation': 'meditation_signup', 'thank-you-download': 'audio_download', 'thank-you-contact': 'contact' };
    const form = isForm(q.get('form')) ? (q.get('form') as FormId) : defaults[page];
    if (form && once(`lead:${q.get('lid') ?? form + ':' + minute}`)) track('generate_lead', { form_id: form, lead_market: leadMarket() });
  }
}

/* ---------- local event times ---------- */
function initLocalTimes() {
  document.querySelectorAll<HTMLTimeElement>('time[data-local-time]').forEach((t) => {
    const d = new Date(t.dateTime);
    if (isNaN(+d)) return;
    t.textContent = new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' }).format(d);
  });
}

export function initSite(): void {
  window.dataLayer = window.dataLayer || [];
  const attr = captureAttribution();
  syncCurrencyButtons();
  initConsentBanner();
  initEarlyStart();
  initClicks();
  initForms(attr);
  initLocalTimes();
  initThankYou();
}
