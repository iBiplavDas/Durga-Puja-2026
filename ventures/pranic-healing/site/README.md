# Pranic healing practice — website

Static Astro 5 site with one Cloudflare Pages Function (`functions/api/lead.ts`).
Contracts: `../docs/04-content-contract.md` (content ⇄ code) and `../docs/05-tracking-contract.md` (consent, events, lead API).

## Commands (run inside `site/`; Node 22)

| Command | What it does |
| --- | --- |
| `npm ci` | Install pinned dependencies (no global installs) |
| `npm run dev` / `npm run dev:fixtures` | Dev server on real content / on fixtures |
| `npm run build` | `astro check` + build from `src/content/**` (real copy) |
| `npm run build:fixtures` | Same, from `fixtures/content/**` (`CONTENT_SOURCE=fixtures`) |
| `npm test` | Unit tests of the lead handler (`node --test`, no extra deps) |
| `npm run placeholders` | Lists unresolved `{{TOKENS}}` (with files) and `SETUP:` items. `CONTENT_SOURCE=fixtures` for fixtures, `-- --strict` to exit 1 |
| `STRICT_PLACEHOLDERS=1 npm run build` | Launch gate: fails on any unresolved founder token, `SETUP:` checkout link or `example.com` origin |
| `npm run build:pages` | Preview build for **https://pujoparikramaguide.in/healing/** → `dist-pages/` (see below) |
| `npm run preview` | Serve `dist/` (static only; the lead API needs Cloudflare) |

The build fails when: a required page/offer file is missing or an extra one exists, a `faq_ids` reference is
unknown, an unknown `{{TOKEN}}` appears, or an internal `href`/markdown link does not resolve to a built route
(`src/lib/content.ts`). Schema errors fail via `src/content.config.ts` (verbatim from the contract).

## Where things are configured

| File | Holds |
| --- | --- |
| `src/config/founder.json` | Founder facts for `{{TOKENS}}` (empty = unresolved, shown highlighted) |
| `src/config/commerce.ts` | All prices (USD/GBP) and checkout links (Cal.com, PayPal). `SETUP:` prefix = not configured |
| `src/config/analytics.ts` | `GTM_ID` (empty → no GTM emitted), Clarity / Meta ids, consent version and denied regions |
| `src/config/features.ts` | Feature flags (courses, testimonials, Meta Pixel, Clarity, CAD/AUD) — all off |
| `src/config/images.ts` | Image key → file in `src/assets/images/` (abstract placeholders only) |
| `src/config/ids.ts` | Closed id lists from the contract |

Cal.com: set each event's "redirect on booking" to `https://<domain>/thank-you/booking/?offer=<offer-id>&cur=<USD|GBP>&uid={uid}`.
PayPal: return URL `https://<domain>/thank-you/purchase/?offer=<offer-id>&cur=<USD|GBP>&tx=<id>`.

## GitHub Pages preview (`npm run build:pages`)

Temporary host until the practice has its own domain: the Durga Puja site's GitHub Pages, subfolder `/healing/`.
Static only (no `/api/lead`). `DEPLOY_TARGET=pages` switches on:

- Astro `site: https://pujoparikramaguide.in` (override with `PAGES_SITE_URL`), `base: '/healing'`, output `dist-pages/`.
- `scripts/rewrite-base.mjs` (post-build): prefixes every root-relative `href`/`src`/`action`/`srcset`/CSS `url()`,
  including links written in content markdown, and absolute origin URLs (canonical, OG, JSON-LD). It fails the build
  if any root-relative URL is left without the prefix. It deletes `robots.txt` and sitemaps, because the domain root owns them.
- **Preview mode** (`src/lib/site.ts` → `PREVIEW`; also available on any build with `PREVIEW_MODE=1`):
  `noindex,nofollow` on every page, no sitemap link, GTM/Clarity/Meta never emitted, a "Preview — opening soon.
  Bookings are not open yet." bar in the sticky header, form submit buttons disabled with an explanatory note
  (the form `action` is `/healing/book/` with GET, so it can never hit a 405 on static hosting), and every booking/checkout
  link goes to `/healing/book/`, which shows the same note.

Deploy: `.github/workflows/deploy.yml` (repo root) runs `npm ci && npm run build:pages` and copies `dist-pages/`
to `app/healing/` before uploading the Pages artifact. Unknown URLs under `/healing/` get the root site's 404 page.
To check it locally: `cp -r dist-pages /tmp/x/healing && cd /tmp/x && python3 -m http.server` → `http://localhost:8000/healing/`.
The Cloudflare build (`npm run build`) is unchanged.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | Astro (or None) |
| Root directory | `ventures/pranic-healing/site` |
| Build command | `npm run build` (add `STRICT_PLACEHOLDERS=1` for production once founder facts are in) |
| Build output | `dist` |
| Functions | `functions/` is picked up automatically → `POST /api/lead` |
| Environment variable (build) | `NODE_VERSION=22`, `SITE_URL=https://<domain>` (or set `DOMAIN` in `founder.json`) |

Runtime environment variables (Pages → Settings → Variables; mark the API key as a secret):

| Variable | Purpose |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key. Unset → leads are accepted and logged, not delivered (local/preview) |
| `BREVO_LIST_MEDITATION`, `BREVO_LIST_AUDIO`, `BREVO_LIST_CONTACT`, `BREVO_LIST_WORKSHOP` | Numeric Brevo list id per form |
| `BREVO_LIST_NEWSLETTER` | List for marketing opt-ins (double opt-in) |
| `BREVO_DOI_TEMPLATE_ID`, `BREVO_DOI_REDIRECT_URL` | Double opt-in template, and the page Brevo sends people to after they confirm: set `BREVO_DOI_REDIRECT_URL=/free-meditation/` (relative paths are resolved against the site origin; this is also the default). The DOI call writes `MARKETING_OPTIN=true` only on confirmation |
| `LEAD_NOTIFY_EMAIL` | Receives contact / workshop notifications (must be a verified Brevo sender) |
| `ALLOWED_ORIGIN` | e.g. `https://<domain>`; requests from other origins get 403 |

## Lead API (`POST /api/lead`)

Accepts JSON and form-encoded posts (forms work with JavaScript off). Honeypot `website` or a submit < 3 s after
render (`t`) → silent success. JSON → `200 {ok, redirect}` / `422 {errors}` / `502`; form post → `303` to
`/thank-you/<page>/?ok=1&form=<form_id>&lid=<id>` (`form`/`lid` let the thank-you page dedupe `generate_lead`).
Forms also send a hidden `lead_market` (contract §3 rule) used for the Brevo `MARKET` attribute.

## Tracking

All dataLayer pushes go through `track()` in `src/lib/analytics.ts` (the 11 contract events). Consent Mode v2
defaults are inlined before GTM in every page's `<head>`; the banner (Accept all / Reject all / Settings) stores
`localStorage.ph_consent`; footer "Cookie settings" reopens it.
