#!/usr/bin/env python3
"""Static SEO checks against a built Astro site (site/dist). Standard library only.

Usage (from ventures/pranic-healing/):
    python3 marketing/seo/seo-check.py site/dist [--domain example.com]
Prints PASS/FAIL per check (ids match marketing/seo/technical-checklist.md). Exit 1 if any FAIL.
"""
import json, os, re, sys
from html.parser import HTMLParser

DIST = sys.argv[1] if len(sys.argv) > 1 else 'site/dist'
DOMAIN = sys.argv[sys.argv.index('--domain') + 1] if '--domain' in sys.argv else None

INDEXABLE = ['/', '/what-is-pranic-healing/', '/sessions/', '/programmes/', '/programmes/calm-and-sleep/',
             '/programmes/relationships-and-forgiveness/', '/programmes/clarity-and-prosperity/',
             '/programmes/meditation-and-spiritual-practice/', '/membership/', '/workshops/', '/about/',
             '/free-meditation/', '/book/', '/faq/', '/blog/', '/contact/', '/privacy/', '/terms/', '/disclaimer/']
NOINDEX_PREFIXES = ('/lp/', '/thank-you/', '/404')
BANNED = re.compile(r"\b(cure[sd]?|curing|treat(s|ed|ing|ment)?|diagnos\w*|disease|illness|cancer|diabetes|depression|"
                    r"anxiety|ptsd|infertility|pain|guarantee\w*|clinically|proven|miracle|100 ?%|instant(ly)?)\b", re.I)
BANNED_EXEMPT = ('/disclaimer/', '/terms/', '/privacy/', '/faq/')   # negation-only pages; review hits by hand
FORBIDDEN_LD = {'LocalBusiness', 'AggregateRating', 'Review'}


class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.title = []; self.in_title = False; self.metas = {}; self.links = []
        self.canon = []; self.h1 = 0; self.imgs = []; self.ld = []; self.in_ld = False; self.buf = ''
        self.hreflang = 0; self.lang = None; self.text = []; self.skip = 0
        self.safety = 0  # depth inside <details data-faq-category="safety"> (compliance-02 N-11: exempt negations)

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == 'html': self.lang = a.get('lang')
        if tag == 'title': self.in_title = True
        if tag == 'meta':
            k = a.get('name') or a.get('property')
            if k: self.metas.setdefault(k.lower(), []).append(a.get('content', ''))
        if tag == 'link':
            if a.get('rel') == 'canonical': self.canon.append(a.get('href', ''))
            if a.get('hreflang'): self.hreflang += 1
        if tag == 'a' and a.get('href'): self.links.append(a['href'])
        if tag == 'h1': self.h1 += 1
        if tag == 'img': self.imgs.append(a)
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_ld = True; self.buf = ''
        if tag in ('script', 'style'): self.skip += 1
        if tag == 'details' and (self.safety or a.get('data-faq-category') == 'safety'): self.safety += 1

    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
        if tag == 'script' and self.in_ld: self.ld.append(self.buf); self.in_ld = False
        if tag in ('script', 'style'): self.skip = max(0, self.skip - 1)
        if tag == 'details' and self.safety: self.safety -= 1

    def handle_data(self, d):
        if self.in_title: self.title.append(d)
        if self.in_ld: self.buf += d
        elif not self.skip and not self.safety: self.text.append(d)


def url_of(path):
    rel = os.path.relpath(path, DIST).replace(os.sep, '/')
    if rel == 'index.html': return '/'
    if rel == '404.html': return '/404'
    return '/' + rel[:-len('index.html')] if rel.endswith('/index.html') else '/' + rel


pages = {}
for root, _, files in os.walk(DIST):
    for f in files:
        if f.endswith('.html'):
            p = os.path.join(root, f); pg = Page(); pg.feed(open(p, encoding='utf-8').read()); pages[url_of(p)] = pg
routes = set(pages)
for root, _, files in os.walk(DIST):
    for f in files: routes.add('/' + os.path.relpath(os.path.join(root, f), DIST).replace(os.sep, '/'))

def noindex(pg): return any('noindex' in c for c in pg.metas.get('robots', []))
results = []
def check(cid, name, fails):
    results.append((cid, name, fails)); print(f"{'PASS' if not fails else 'FAIL'}  {cid} {name}" + ('' if not fails else ''.join(f"\n      - {x}" for x in fails[:15])))

idx = {u: p for u, p in pages.items() if not noindex(p)}
titles = {u: ''.join(p.title).strip() for u, p in pages.items()}
check('T1', 'one <title> 20-60 chars, unique across indexable pages',
      [f"{u}: {len(t)} chars" for u, t in titles.items() if u in idx and not 20 <= len(t) <= 60] +
      [f"duplicate title: {t}" for t in {titles[u] for u in idx} if [titles[v] for v in idx].count(t) > 1])
descs = {u: (p.metas.get('description') or [''])[0] for u, p in idx.items()}
check('T2', 'meta description 70-155 chars, unique',
      [f"{u}: {len(d)} chars" for u, d in descs.items() if not 70 <= len(d) <= 155] +
      [f"duplicate description on {u}" for u, d in descs.items() if list(descs.values()).count(d) > 1])
check('T3', 'exactly one <h1> per page', [f"{u}: {p.h1}" for u, p in pages.items() if p.h1 != 1])
cf = []
for u, p in idx.items():
    if len(p.canon) != 1: cf.append(f"{u}: {len(p.canon)} canonicals"); continue
    c = p.canon[0]
    if not c.startswith('https://') or not c.endswith(u if u != '/' else '/'): cf.append(f"{u}: canonical {c}")
    if DOMAIN and not c.startswith(f"https://{DOMAIN}/"): cf.append(f"{u}: canonical host {c}")
check('T4', 'self-referencing absolute https canonical with trailing slash', cf)
sm = ''
for root, _, files in os.walk(DIST):
    for f in files:
        if f.startswith('sitemap') and f.endswith('.xml'): sm += open(os.path.join(root, f), encoding='utf-8').read()
locs = {re.sub(r'^https?://[^/]+', '', l) for l in re.findall(r'<loc>([^<]+)</loc>', sm)}
blog = [u for u in idx if u.startswith('/blog/') and u != '/blog/']
check('T5', 'sitemap lists all indexable URLs + blog posts, no noindex URLs',
      (['no sitemap*.xml in dist'] if not sm else []) + [f"missing {u}" for u in INDEXABLE + blog if u not in locs] +
      [f"should not list {l}" for l in locs if l.startswith(NOINDEX_PREFIXES)])
nf = [f"{u}: should be noindex" for u, p in pages.items() if u.startswith(NOINDEX_PREFIXES) and not noindex(p)]
nf += [f"{u}: unexpected noindex" for u in INDEXABLE + blog if u in pages and noindex(pages[u])]
check('T6', 'noindex on /lp/, /thank-you/, 404 only', nf)
rb = os.path.join(DIST, 'robots.txt'); rt = open(rb).read() if os.path.exists(rb) else ''
check('T7', 'robots.txt exists, references sitemap, does not block /lp/ or /thank-you/',
      (['robots.txt missing'] if not rt else []) + (['no Sitemap: line'] if 'sitemap:' not in rt.lower() else []) +
      [l for l in rt.splitlines() if l.lower().startswith('disallow') and ('/lp' in l or '/thank-you' in l or l.strip().lower() == 'disallow: /')])
lf, types = [], {}
for u, p in pages.items():
    for raw in p.ld:
        try:
            data = json.loads(raw)
        except Exception as e:
            lf.append(f"{u}: JSON-LD parse error {e}"); continue
        found = set(re.findall(r'"@type":\s*"([^"]+)"', json.dumps(data)))
        types.setdefault(u, set()).update(found)
        if found & FORBIDDEN_LD: lf.append(f"{u}: forbidden type {found & FORBIDDEN_LD}")
need = {'/': {'Organization', 'WebSite'}, '/about/': {'Person'}, '/sessions/': {'Service', 'Offer'}, '/faq/': {'FAQPage'}}
for u, t in need.items():
    if u in pages and not t <= types.get(u, set()): lf.append(f"{u}: missing {t - types.get(u, set())}")
for u in blog:
    if not {'BlogPosting', 'BreadcrumbList'} <= types.get(u, set()): lf.append(f"{u}: needs BlogPosting + BreadcrumbList")
check('T8', 'JSON-LD parses, expected types present, no LocalBusiness/AggregateRating/Review', lf)
check('T9', 'every <img> has alt (alt="" only if decorative) and width/height',
      [f"{u}: {i.get('src')}" for u, p in pages.items() for i in p.imgs
       if 'alt' not in i or (i.get('alt') == '' and i.get('role') != 'presentation' and i.get('aria-hidden') != 'true')
       or not (i.get('width') and i.get('height'))])
bl, inbound = [], {}
for u, p in pages.items():
    for h in p.links:
        if h.startswith('/') and not h.startswith('//'):
            path = h.split('#')[0].split('?')[0]
            inbound.setdefault(path, set()).add(u)
            if path not in routes and path.rstrip('/') + '/' not in routes: bl.append(f"{u} -> {h}")
            elif path != '/' and not path.endswith('/') and '.' not in path.split('/')[-1]: bl.append(f"{u} -> {h} (no trailing slash)")
check('T10', 'internal links resolve, trailing slash, no orphan indexable pages',
      bl + [f"orphan: {u}" for u in idx if u != '/' and not (inbound.get(u, set()) - {u})])
p404 = pages.get('/404')
check('T11', '404.html exists, noindex, links home',
      ['dist/404.html missing'] if not p404 else ([] if noindex(p404) else ['404 not noindex']) + ([] if '/' in p404.links else ['404 has no link to /']))
leak = [u for u, p in pages.items() if re.search(r'\{\{[A-Z_:a-z-]+\}\}|\[[A-Z_]{4,}\]', ''.join(p.text) + ''.join(p.title))]
check('T12', 'no unresolved {{TOKENS}} or [TOKEN] markers (run after STRICT_PLACEHOLDERS=1 build)', leak)
check('T13', 'no hreflang tags; <html lang="en…">',
      [f"{u}: hreflang" for u, p in pages.items() if p.hreflang] + [f"{u}: lang={p.lang}" for u, p in pages.items() if not (p.lang or '').startswith('en')])
og = []
for u, p in idx.items():
    for k in ('og:title', 'og:description', 'og:image', 'twitter:card'):
        if not p.metas.get(k): og.append(f"{u}: missing {k}")
    if p.metas.get('og:image') and not p.metas['og:image'][0].startswith('https://'): og.append(f"{u}: og:image not absolute")
check('T14', 'Open Graph + Twitter card tags, absolute og:image', og)
check('T15', 'banned-term scan of rendered text (exempt pages: review hits by hand)',
      [f"{u}: '{m.group(0)}'" for u, p in pages.items() if not u.startswith(BANNED_EXEMPT)
       for m in BANNED.finditer(' '.join(p.text))])
failed = [r for r in results if r[2]]
print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
sys.exit(1 if failed else 0)
