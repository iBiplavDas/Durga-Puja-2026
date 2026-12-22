// Lead intake shared by the Cloudflare Pages Function (functions/api/lead.ts) and the unit tests.
// Contract: docs/05 §5 (fields, responses, env vars) and §6 (Brevo attributes).
// Patterns: honeypot accepted-then-dropped (never a 422 that reveals the trap); JSON + form-encoded
// intake with a no-JS 303 redirect; delivery sinks that never throw.
import { FORM_IDS, type FormId } from '../config/ids.ts';

export interface LeadEnv {
  BREVO_API_KEY?: string;
  BREVO_LIST_MEDITATION?: string;
  BREVO_LIST_AUDIO?: string;
  BREVO_LIST_CONTACT?: string;
  BREVO_LIST_WORKSHOP?: string;
  BREVO_LIST_NEWSLETTER?: string;
  BREVO_DOI_TEMPLATE_ID?: string;
  BREVO_DOI_REDIRECT_URL?: string;
  LEAD_NOTIFY_EMAIL?: string;
  ALLOWED_ORIGIN?: string;
}
export interface LeadOptions { fetch?: typeof fetch; now?: () => number; log?: (...args: unknown[]) => void }

export type Lead = {
  form_id: FormId; first_name: string; email: string; country?: string; timezone?: string;
  whatsapp?: string; whatsapp_optin: boolean; marketing_optin: boolean; message?: string;
  organisation?: string; team_size?: number; event_id?: string; lead_market: 'us' | 'uk' | 'other';
  utm_source?: string; utm_medium?: string; utm_campaign?: string; utm_term?: string; utm_content?: string;
  gclid?: string; landing_page?: string; referrer?: string;
};

export const REDIRECTS: Record<FormId, string> = {
  meditation_signup: '/thank-you/meditation/',
  audio_download: '/thank-you/download/',
  contact: '/thank-you/contact/',
  workshop_enquiry: '/thank-you/contact/',
};
const LIST_ENV: Record<FormId, keyof LeadEnv> = {
  meditation_signup: 'BREVO_LIST_MEDITATION', audio_download: 'BREVO_LIST_AUDIO',
  contact: 'BREVO_LIST_CONTACT', workshop_enquiry: 'BREVO_LIST_WORKSHOP',
};
const HIDDEN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'landing_page', 'referrer'] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const E164_RE = /^\+[1-9]\d{6,14}$/;
const BREVO = 'https://api.brevo.com/v3';

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const bool = (v: unknown) => v === true || v === 'true' || v === 'on' || v === '1' || v === 1;

/** Validates raw input; returns either a clean Lead or field errors. Shared by client hints and server. */
export function validateLead(raw: Record<string, unknown>): { lead?: Lead; errors?: Record<string, string> } {
  const errors: Record<string, string> = {};
  const form_id = str(raw.form_id) as FormId;
  if (!(FORM_IDS as readonly string[]).includes(form_id)) errors.form_id = 'Unknown form.';
  const first_name = str(raw.first_name);
  if (first_name.length < 1 || first_name.length > 60) errors.first_name = 'Please enter your first name.';
  const email = str(raw.email).toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = 'Please enter a valid email address.';
  const country = str(raw.country).toUpperCase();
  if ((form_id === 'meditation_signup' || form_id === 'audio_download') && !/^[A-Z]{2}$/.test(country)) errors.country = 'Please choose your country.';
  else if (country && !/^[A-Z]{2}$/.test(country)) errors.country = 'Please choose your country.';
  const timezone = str(raw.timezone).slice(0, 64);
  const whatsapp_optin = bool(raw.whatsapp_optin);
  const whatsapp = str(raw.whatsapp).replace(/[\s()-]/g, '');
  if (whatsapp && !E164_RE.test(whatsapp)) errors.whatsapp = 'Use international format, e.g. +447700900123.';
  const message = str(raw.message);
  if (message.length > 1000) errors.message = 'Please keep your message under 1,000 characters.';
  if ((form_id === 'contact' || form_id === 'workshop_enquiry') && !message) errors.message = 'Please add a short message.';
  const organisation = str(raw.organisation);
  if (organisation.length > 100) errors.organisation = 'Please keep this under 100 characters.';
  if (form_id === 'workshop_enquiry' && !organisation) errors.organisation = 'Please tell us your organisation.';
  const teamRaw = str(raw.team_size);
  const team_size = teamRaw ? Number(teamRaw) : undefined;
  if (team_size !== undefined && (!Number.isInteger(team_size) || team_size < 1 || team_size > 100000)) errors.team_size = 'Please enter a whole number.';
  if (Object.keys(errors).length) return { errors };

  const lm = str(raw.lead_market);
  const lead_market: Lead['lead_market'] = lm === 'us' || lm === 'uk' || lm === 'other' ? lm
    : country === 'GB' || timezone === 'Europe/London' ? 'uk' : timezone.startsWith('America/') ? 'us' : 'other';
  const lead: Lead = { form_id, first_name, email, whatsapp_optin, marketing_optin: bool(raw.marketing_optin), lead_market,
    ...(country ? { country } : {}), ...(timezone ? { timezone } : {}),
    ...(whatsapp && whatsapp_optin ? { whatsapp } : {}), ...(message ? { message } : {}),
    ...(organisation ? { organisation } : {}), ...(team_size !== undefined ? { team_size } : {}),
    ...(str(raw.event_id) ? { event_id: str(raw.event_id).slice(0, 120) } : {}) };
  for (const k of HIDDEN) { const v = str(raw[k]).slice(0, 300); if (v) lead[k] = v; }
  return { lead };
}

/** Brevo contact attributes (docs/05 §6). LEAD_SOURCE and first-touch UTMs only for new contacts.
 *  Never writes STAGE or OFFER_LAST (Make.com owns them), so a form fill can never downgrade a client. */
export function brevoAttributes(lead: Lead, isNew: boolean, nowIso: string): Record<string, string | number | boolean> {
  const a: Record<string, string | number | boolean> = {
    FIRSTNAME: lead.first_name, LAST_FORM: lead.form_id, CONSENT_TS: nowIso.slice(0, 10),
    MARKET: lead.lead_market.toUpperCase(), WHATSAPP_OPTIN: lead.whatsapp_optin,
  };
  if (lead.country) a.COUNTRY = lead.country;
  if (lead.timezone) a.TIMEZONE = lead.timezone;
  if (lead.whatsapp) a.WHATSAPP = lead.whatsapp;
  if (lead.event_id) a.EVENT_ID = lead.event_id;
  if (lead.organisation) a.ORGANISATION = lead.organisation;
  if (lead.team_size !== undefined) a.TEAM_SIZE = lead.team_size;
  if (lead.gclid) a.GCLID = lead.gclid;
  if (isNew) {
    a.LEAD_SOURCE = lead.form_id;
    a.MARKETING_OPTIN = false; // becomes true only after the double opt-in confirmation
    if (lead.utm_source) a.UTM_SOURCE = lead.utm_source;
    if (lead.utm_medium) a.UTM_MEDIUM = lead.utm_medium;
    if (lead.utm_campaign) a.UTM_CAMPAIGN = lead.utm_campaign;
    if (lead.landing_page) a.LANDING_PAGE = lead.landing_page;
  }
  return a;
}

async function readBody(request: Request): Promise<{ data: Record<string, unknown>; isJson: boolean }> {
  const type = request.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    try { const d = await request.json(); return { data: d && typeof d === 'object' ? (d as Record<string, unknown>) : {}, isJson: true }; }
    catch { return { data: {}, isJson: true }; }
  }
  const data: Record<string, unknown> = {};
  try { (await request.formData()).forEach((v, k) => { data[k] = typeof v === 'string' ? v : ''; }); } catch { /* empty body */ }
  return { data, isJson: false };
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

function successRedirect(form: string): string {
  const f = (FORM_IDS as readonly string[]).includes(form) ? (form as FormId) : 'contact';
  const lid = Math.random().toString(36).slice(2, 10);
  return `${REDIRECTS[f]}?ok=1&form=${f}&lid=${lid}`;
}
function success(isJson: boolean, form: string, origin: string): Response {
  const redirect = successRedirect(form);
  if (isJson) return json(200, { ok: true, redirect });
  return new Response(null, { status: 303, headers: { location: new URL(redirect, origin).toString(), 'cache-control': 'no-store' } });
}
function errorPage(errors: Record<string, string>): Response {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  const items = Object.values(errors).map((m) => `<li>${esc(m)}</li>`).join('');
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Please check your details</title>` +
    `<body style="font-family:system-ui;max-width:36rem;margin:3rem auto;padding:0 1rem"><h1>Please check your details</h1><ul>${items}</ul>` +
    `<p><a href="javascript:history.back()">Go back to the form</a></p></body></html>`, { status: 422, headers: { 'content-type': 'text/html; charset=utf-8' } });
}

export async function handleLead(request: Request, env: LeadEnv, opts: LeadOptions = {}): Promise<Response> {
  const doFetch = opts.fetch ?? fetch;
  const now = opts.now ?? Date.now;
  const log = opts.log ?? console.log;
  const url = new URL(request.url);
  const origin = request.headers.get('origin');
  if (env.ALLOWED_ORIGIN && origin && origin !== env.ALLOWED_ORIGIN) return json(403, { ok: false, errors: { origin: 'Origin not allowed.' } });

  const { data, isJson } = await readBody(request);
  const form = str(data.form_id);
  // Bots: honeypot filled, or submitted < 3 s after render → pretend success, drop silently.
  if (str(data.website)) return success(isJson, form, url.origin);
  const t = Number(str(data.t));
  if (Number.isFinite(t) && t > 0 && now() - t < 3000) return success(isJson, form, url.origin);

  const { lead, errors } = validateLead(data);
  if (!lead) return isJson ? json(422, { ok: false, errors }) : errorPage(errors ?? {});

  if (!env.BREVO_API_KEY) {
    log('[lead] BREVO_API_KEY not set — lead accepted but not delivered', { form_id: lead.form_id });
    return success(isJson, lead.form_id, url.origin);
  }
  const headers = { 'api-key': env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' };
  const nowIso = new Date(now()).toISOString();
  try {
    let isNew = true;
    try {
      const existing = await doFetch(`${BREVO}/contacts/${encodeURIComponent(lead.email)}`, { headers });
      isNew = existing.status === 404;
    } catch { isNew = false; } // lookup failed: treat as existing so LEAD_SOURCE / MARKETING_OPTIN / first-touch UTMs are never overwritten
    const listId = Number(env[LIST_ENV[lead.form_id]]);
    const res = await doFetch(`${BREVO}/contacts`, { method: 'POST', headers, body: JSON.stringify({
      email: lead.email, attributes: brevoAttributes(lead, isNew, nowIso), updateEnabled: true,
      ...(Number.isFinite(listId) && listId > 0 ? { listIds: [listId] } : {}) }) });
    if (!res.ok) { log('[lead] Brevo upsert failed', res.status); return json(502, { ok: false, errors: { _: 'Could not save right now. Please try again.' } }); }
  } catch (err) {
    log('[lead] Brevo upsert error', err);
    return json(502, { ok: false, errors: { _: 'Could not save right now. Please try again.' } });
  }
  // Secondary sinks never fail the request.
  if (lead.marketing_optin && env.BREVO_LIST_NEWSLETTER && env.BREVO_DOI_TEMPLATE_ID) {
    try {
      await doFetch(`${BREVO}/contacts/doubleOptinConfirmation`, { method: 'POST', headers, body: JSON.stringify({
        email: lead.email, includeListIds: [Number(env.BREVO_LIST_NEWSLETTER)], templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
        redirectionUrl: new URL(env.BREVO_DOI_REDIRECT_URL || '/free-meditation/', url.origin).toString(),
        attributes: { FIRSTNAME: lead.first_name, MARKETING_OPTIN: true } }) }); // applied by Brevo only after the contact confirms
    } catch (err) { log('[lead] DOI error', err); }
  }
  if ((lead.form_id === 'contact' || lead.form_id === 'workshop_enquiry') && env.LEAD_NOTIFY_EMAIL) {
    try {
      const lines = [`Form: ${lead.form_id}`, `Name: ${lead.first_name}`, `Email: ${lead.email}`,
        lead.organisation ? `Organisation: ${lead.organisation}` : '', lead.team_size ? `Team size: ${lead.team_size}` : '',
        `Market: ${lead.lead_market}`, '', lead.message ?? ''].filter((l, i) => l || i > 5);
      await doFetch(`${BREVO}/smtp/email`, { method: 'POST', headers, body: JSON.stringify({
        sender: { email: env.LEAD_NOTIFY_EMAIL, name: 'Website' }, to: [{ email: env.LEAD_NOTIFY_EMAIL }],
        replyTo: { email: lead.email, name: lead.first_name }, subject: `New ${lead.form_id.replace('_', ' ')} from ${lead.first_name}`,
        textContent: lines.join('\n') }) });
    } catch (err) { log('[lead] notify error', err); }
  }
  return success(isJson, lead.form_id, url.origin);
}
