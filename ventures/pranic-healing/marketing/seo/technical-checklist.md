# Technical SEO checklist

Owner: seo-specialist · Run by: qa-integrator (WP7 criterion 3) against `site/dist` after `cd site && npm run build`.

## Hreflang decision (recorded)

**One English site, no hreflang until Canada/Australia launch.** The site serves the US and UK from the same URLs, in one market-neutral English (`04` §4), with a USD/GBP currency switch (`?cur=usd|gbp` plus a stored preference) that changes prices only, not copy or URLs. Hreflang is for alternate URLs in different languages or regional variants; we have no alternates, so adding `en-US`/`en-GB` pointing at the same page would be redundant at best and a source of errors at worst. Set `<html lang="en">`, keep one self-referencing canonical per page, and make sure `?cur=` variants canonicalise to the clean URL (never indexed separately). Revisit in months 7–12 only if CA/AU need separate URLs with different copy or prices; if they stay on the same URLs with a currency switch, hreflang remains unnecessary. UK relevance comes from content (3 of 4 launch articles are `market: uk`), UK directory links (`off-page.md`) and a `.com` domain with no geotarget set in Search Console.

## Automated checks (run all with one command)

```bash
cd ventures/pranic-healing
(cd site && npm run build)                                   # then, for the launch gate, STRICT_PLACEHOLDERS=1 npm run build
python3 marketing/seo/seo-check.py site/dist --domain <your-domain>   # stdlib only; exit 0 = all pass
```

| ID | Check | Pass condition | Method (inside `seo-check.py`, or manual equivalent) |
| --- | --- | --- | --- |
| T1 | Unique titles | One `<title>` per page, 20–60 chars, no duplicates among indexable pages | Parse every `dist/**/*.html`; manual: `grep -rho '<title>[^<]*' site/dist \| sort \| uniq -d` must print nothing |
| T2 | Meta descriptions | Present, 70–155 chars, unique on indexable pages | `meta[name=description]` length and duplicate check |
| T3 | One H1 | Exactly one `<h1>` on every page | Count `<h1>` per file; manual: `grep -c '<h1' file` |
| T4 | Canonical | Exactly one `rel=canonical`, absolute `https://<domain>/…`, ends with the page's own path and a trailing slash | Compare canonical to file path; manual: `grep -o 'rel="canonical" href="[^"]*"' site/dist/sessions/index.html` |
| T5 | Sitemap contents | `sitemap*.xml` lists all 19 indexable URLs in `01` §4 + every non-draft blog post; lists no `/lp/`, `/thank-you/`, `/404` | Parse `<loc>`; manual: `grep -o '<loc>[^<]*' site/dist/sitemap-0.xml` |
| T6 | Noindex rules | `noindex` on `/lp/*`, `/thank-you/*`, `/404` only; never on an indexable page | `meta[name=robots]`; manual: `grep -rl 'noindex' site/dist` |
| T7 | robots.txt | Exists; has `Sitemap: https://<domain>/sitemap-index.xml`; does **not** disallow `/lp/` or `/thank-you/` (crawlers must see their `noindex`) | Read `dist/robots.txt` |
| T8 | JSON-LD | Every `application/ld+json` block parses; `/` has Organization + WebSite, `/about/` Person, `/sessions/` Service + Offer, `/faq/` FAQPage, each blog post BlogPosting + BreadcrumbList (+ FAQPage when `faq` set); **no** LocalBusiness, AggregateRating or Review | `json.loads` per block; spot-check one page per type in Google's Rich Results Test after deploy |
| T9 | Image alt + size | Every `<img>` has `alt` (empty only with `role="presentation"`/`aria-hidden`) and `width`/`height` (prevents CLS) | Parse `<img>` attributes |
| T10 | Internal links | Every root-relative `href` resolves to a file in `dist`, uses a trailing slash, and every indexable page has ≥ 1 inbound internal link (no orphans) | Link graph from all `<a href>`; alternative: `npx linkinator site/dist --recurse` (no global install) |
| T11 | 404 page | `dist/404.html` exists, is `noindex`, links to `/` | File check; post-deploy: `curl -sI https://<domain>/nope/ \| head -1` returns `404` |
| T12 | Placeholders | No `{{TOKEN}}` or highlighted `[TOKEN]` in rendered text/titles (launch gate only — expected to fail on pre-launch builds) | Regex on text; plus `npm run placeholders` |
| T13 | Language / hreflang | `<html lang="en">` everywhere; zero `hreflang` links (decision above) | Attribute scan |
| T14 | Social tags | `og:title`, `og:description`, absolute `https` `og:image`, `twitter:card` on indexable pages | Meta scan |
| T15 | Banned terms in output | Charter §0 regex finds nothing in rendered text outside exempt pages (`/disclaimer/`, `/terms/`, `/privacy/`, `/faq/` — review hits there by hand: negation only) | Regex over visible text |

## Post-deploy checks (manual, on the live domain)

| ID | Check | Pass condition | Method |
| --- | --- | --- | --- |
| D1 | HTTPS + host | `http://` and `www.` 301 to `https://<domain>/` in one hop | `curl -sI http://www.<domain>/ \| grep -i '^location'` |
| D2 | Trailing slash | `/sessions` 301s to `/sessions/` (Cloudflare Pages default) | `curl -sI https://<domain>/sessions` |
| D3 | `?cur=` handling | `/sessions/?cur=gbp` returns 200 with canonical `https://<domain>/sessions/` | `curl -s … \| grep canonical` |
| D4 | Core Web Vitals (mobile) | LCP < 2.5 s, CLS < 0.1, INP < 200 ms; Lighthouse performance ≥ 90 on `/`, `/lp/stress-relief/`, one blog post | PageSpeed Insights (free) or `npx lighthouse <url> --preset=perf --form-factor=mobile` |
| D5 | Performance budget | Hero image served as AVIF/WebP via Astro `<Image>`, ≤ 150 KB; total JS on content pages ≤ 100 KB gzipped (GTM + consent + Cal.com embed only on `/book/` and LPs); fonts self-hosted with `font-display: swap` | DevTools network panel / Lighthouse "resource summary" |
| D6 | Search Console | Domain property verified (DNS TXT); `sitemap-index.xml` submitted; no geotarget; coverage report shows LPs/thank-you as "Excluded by noindex" | Search Console (free) |
| D7 | Bing Webmaster Tools | Import from Search Console; sitemap submitted | Bing WMT (free) |

## Schema plan (implemented by web-developer via JSON-LD helpers, `02` stack)

| Page | Types | Key fields / notes |
| --- | --- | --- |
| `/` | Organization, WebSite | `name` = `{{PRACTICE_NAME}}`, `url`, `logo`, `sameAs` (YouTube/Instagram once live). No LocalBusiness (online only, no premises) |
| `/about/` | Person | `name` `{{HEALER_NAME}}`, `jobTitle` from `{{CERT_LEVEL}}`, `worksFor` Organization. No invented awards |
| `/sessions/`, `/programmes/*`, `/membership/` | Service + Offer | `serviceType` "Distance energy healing session" etc.; `areaServed` US, GB; `offers.price` + `priceCurrency` from `commerce.ts` (one Offer per currency) |
| `/faq/` | FAQPage | From `faqs` collection |
| `/blog/<slug>/` | BlogPosting, BreadcrumbList, FAQPage (if `faq`) | `author` Person `{{HEALER_NAME}}`, `datePublished`, `dateModified` (`updated`), `image` |
| `/free-meditation/` | Event (per upcoming `free-meditation` entry) | `eventAttendanceMode` Online, `location` VirtualLocation, `isAccessibleForFree` true, `startDate` with +05:30 offset |
| Never | AggregateRating, Review, LocalBusiness, MedicalBusiness, MedicalTherapy | Charter rules 1 and 3 |
