// Cloudflare Pages Function: POST /api/lead (docs/05 §5). Logic lives in src/lib/lead.ts (unit-tested).
import { handleLead, type LeadEnv } from '../../src/lib/lead.ts';

type Ctx = { request: Request; env: LeadEnv };

export const onRequestPost = (ctx: Ctx): Promise<Response> => handleLead(ctx.request, ctx.env);

export const onRequestGet = (): Response =>
  new Response(JSON.stringify({ ok: false, error: 'Use POST' }), { status: 405, headers: { allow: 'POST', 'content-type': 'application/json' } });
