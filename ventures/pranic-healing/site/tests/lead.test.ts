import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleLead, validateLead, type LeadEnv } from '../src/lib/lead.ts';

const NOW = 1_800_000_000_000;
const base = { form_id: 'meditation_signup', first_name: 'Asha', email: 'Asha@Example.com', country: 'GB', timezone: 'Europe/London', t: String(NOW - 10_000) };
const req = (body: Record<string, string>, form = false) => new Request('https://site.test/api/lead', form
  ? { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body).toString() }
  : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

function fakeFetch(status = 200) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const fn = (async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init });
    if (String(url).includes('/contacts/') && !init?.method) return new Response('{}', { status: 404 });
    return new Response('{}', { status });
  }) as typeof fetch;
  return { fn, calls };
}
const quiet = () => {};
const opts = (f = fakeFetch()) => ({ fetch: f.fn, now: () => NOW, log: quiet });

test('valid JSON → 200 with thank-you redirect', async () => {
  const res = await handleLead(req(base), {}, opts());
  assert.equal(res.status, 200);
  const body = (await res.json()) as { ok: boolean; redirect: string };
  assert.equal(body.ok, true);
  assert.match(body.redirect, /^\/thank-you\/meditation\/\?ok=1&form=meditation_signup/);
});

test('form-encoded post → 303 redirect (works without JS)', async () => {
  const res = await handleLead(req({ ...base, form_id: 'audio_download' }, true), {}, opts());
  assert.equal(res.status, 303);
  assert.match(res.headers.get('location') ?? '', /^https:\/\/site\.test\/thank-you\/download\/\?ok=1/);
});

test('missing email → 422 with field error', async () => {
  const { email: _omit, ...noEmail } = base;
  const res = await handleLead(req(noEmail), {}, opts());
  assert.equal(res.status, 422);
  const body = (await res.json()) as { ok: boolean; errors: Record<string, string> };
  assert.equal(body.ok, false);
  assert.ok(body.errors.email);
});

test('honeypot filled → silent success, nothing delivered', async () => {
  const f = fakeFetch();
  const res = await handleLead(req({ ...base, website: 'http://spam' }), { BREVO_API_KEY: 'k' }, opts(f));
  assert.equal(res.status, 200);
  assert.equal(((await res.json()) as { ok: boolean }).ok, true);
  assert.equal(f.calls.length, 0);
});

test('submitted < 3 s after render → silent success, nothing delivered', async () => {
  const f = fakeFetch();
  const res = await handleLead(req({ ...base, t: String(NOW - 1500) }), { BREVO_API_KEY: 'k' }, opts(f));
  assert.equal(res.status, 200);
  assert.equal(f.calls.length, 0);
});

test('no BREVO_API_KEY → success without any network call', async () => {
  const f = fakeFetch();
  const res = await handleLead(req(base), {}, opts(f));
  assert.equal(res.status, 200);
  assert.equal(f.calls.length, 0);
});

test('with BREVO_API_KEY → upserts contact with contract attributes and list', async () => {
  const f = fakeFetch();
  const env: LeadEnv = { BREVO_API_KEY: 'k', BREVO_LIST_MEDITATION: '7', BREVO_LIST_NEWSLETTER: '9', BREVO_DOI_TEMPLATE_ID: '3' };
  const res = await handleLead(req({ ...base, marketing_optin: 'true', utm_source: 'whatsapp', event_id: '2027-01-10-free-meditation' }), env, opts(f));
  assert.equal(res.status, 200);
  const upsert = f.calls.find((c) => c.url.endsWith('/v3/contacts') && c.init?.method === 'POST');
  assert.ok(upsert);
  const payload = JSON.parse(String(upsert.init?.body));
  assert.equal(payload.email, 'asha@example.com');
  assert.equal(payload.updateEnabled, true);
  assert.deepEqual(payload.listIds, [7]);
  assert.equal(payload.attributes.LEAD_SOURCE, 'meditation_signup');
  assert.equal(payload.attributes.MARKET, 'UK');
  assert.equal(payload.attributes.UTM_SOURCE, 'whatsapp');
  assert.equal(payload.attributes.EVENT_ID, '2027-01-10-free-meditation');
  assert.ok(f.calls.some((c) => c.url.endsWith('/contacts/doubleOptinConfirmation')));
});

test('Brevo failure → 502 so the client can offer a retry', async () => {
  const res = await handleLead(req(base), { BREVO_API_KEY: 'k' }, opts(fakeFetch(500)));
  assert.equal(res.status, 502);
});

test('workshop enquiry requires organisation and message; whatsapp kept only with opt-in', () => {
  assert.ok(validateLead({ form_id: 'workshop_enquiry', first_name: 'A', email: 'a@b.co' }).errors?.organisation);
  const ok = validateLead({ form_id: 'contact', first_name: 'A', email: 'a@b.co', message: 'Hi', whatsapp: '+447700900123' });
  assert.equal(ok.lead?.whatsapp, undefined);
});

// QA-01: lifecycle protection (docs/05 §6, CRM hand-off) and DOI payload.
const env: LeadEnv = { BREVO_API_KEY: 'k', BREVO_LIST_MEDITATION: '3', BREVO_LIST_NEWSLETTER: '7', BREVO_DOI_TEMPLATE_ID: '9' };
function brevoFetch(lookup: 'new' | 'existing' | 'throw') {
  const calls: { url: string; body?: Record<string, any> }[] = [];
  const fn = (async (url: string | URL | Request, init?: RequestInit) => {
    const u = String(url);
    if (u.includes('/contacts/') && !init?.method) {
      if (lookup === 'throw') throw new Error('network');
      return new Response('{}', { status: lookup === 'new' ? 404 : 200 });
    }
    calls.push({ url: u, body: init?.body ? JSON.parse(String(init.body)) : undefined });
    return new Response('{}', { status: 201 });
  }) as typeof fetch;
  return { fn, calls };
}
const upsert = (calls: { url: string; body?: Record<string, any> }[]) => calls.find((c) => c.url.endsWith('/contacts'))!.body!;

test('new contact: LEAD_SOURCE set, MARKETING_OPTIN false, STAGE never written', async () => {
  const f = brevoFetch('new');
  await handleLead(req({ ...base, utm_source: 'google' }), env, { fetch: f.fn, now: () => NOW, log: quiet });
  const a = upsert(f.calls).attributes;
  assert.equal(a.LEAD_SOURCE, 'meditation_signup');
  assert.equal(a.MARKETING_OPTIN, false);
  assert.equal(a.UTM_SOURCE, 'google');
  assert.ok(!('STAGE' in a) && !('OFFER_LAST' in a));
});

test('existing contact: LEAD_SOURCE, MARKETING_OPTIN, first-touch UTMs and STAGE untouched', async () => {
  const f = brevoFetch('existing');
  await handleLead(req({ ...base, form_id: 'audio_download', utm_source: 'facebook' }), env, { fetch: f.fn, now: () => NOW, log: quiet });
  const a = upsert(f.calls).attributes;
  assert.equal(a.LAST_FORM, 'audio_download');
  for (const k of ['LEAD_SOURCE', 'MARKETING_OPTIN', 'UTM_SOURCE', 'LANDING_PAGE', 'STAGE', 'OFFER_LAST']) assert.ok(!(k in a), k);
});

test('lookup failure is treated as existing (never overwrites LEAD_SOURCE)', async () => {
  const f = brevoFetch('throw');
  const res = await handleLead(req(base), env, { fetch: f.fn, now: () => NOW, log: quiet });
  assert.equal(res.status, 200);
  const a = upsert(f.calls).attributes;
  assert.ok(!('LEAD_SOURCE' in a) && !('MARKETING_OPTIN' in a));
});

test('marketing opt-in → DOI with MARKETING_OPTIN:true and absolute /free-meditation/ redirect', async () => {
  const f = brevoFetch('new');
  await handleLead(req({ ...base, marketing_optin: 'true' }), env, { fetch: f.fn, now: () => NOW, log: quiet });
  const doi = f.calls.find((c) => c.url.endsWith('/contacts/doubleOptinConfirmation'))!.body!;
  assert.deepEqual(doi.attributes, { FIRSTNAME: 'Asha', MARKETING_OPTIN: true });
  assert.deepEqual(doi.includeListIds, [7]);
  assert.equal(doi.redirectionUrl, 'https://site.test/free-meditation/');
  const f2 = brevoFetch('new');
  await handleLead(req({ ...base, marketing_optin: 'true' }), { ...env, BREVO_DOI_REDIRECT_URL: '/free-meditation/' }, { fetch: f2.fn, now: () => NOW, log: quiet });
  assert.equal(f2.calls.find((c) => c.url.endsWith('doubleOptinConfirmation'))!.body!.redirectionUrl, 'https://site.test/free-meditation/');
});
