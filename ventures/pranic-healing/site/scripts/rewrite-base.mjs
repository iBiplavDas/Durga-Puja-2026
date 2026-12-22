#!/usr/bin/env node
// Post-build step for the GitHub Pages preview (npm run build:pages).
// Astro's `base` already prefixes its own assets; this prefixes everything written as a root-relative URL
// (component links, markdown links from content, form actions, srcset, CSS url()) and absolute origin URLs,
// then removes files that must not exist under the subfolder (robots.txt, sitemaps).
// Usage: node scripts/rewrite-base.mjs <outDir> <base> <origin>
import fs from 'node:fs';
import path from 'node:path';

const [outDir = 'dist-pages', base = '/healing', origin = 'https://pujoparikramaguide.in'] = process.argv.slice(2);
const b = base.replace(/\/$/, '');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const notPrefixed = `(?!/|${esc(b.slice(1))}(?:/|"|'|\\?|#|$))`; // not protocol-relative, not already prefixed
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

const ATTR = new RegExp(`(\\s(?:href|src|action|poster|data-src)=["'])/${notPrefixed}`, 'g');
const SRCSET = /(\s(?:srcset|imagesrcset)=")([^"]*)"/g;
const ORIGIN = new RegExp(`${esc(origin)}/${notPrefixed}`, 'g');
const CSSURL = new RegExp(`url\\((["']?)/${notPrefixed}`, 'g');

let files = 0, changed = 0;
for (const f of walk(outDir)) {
  const ext = path.extname(f);
  if (!['.html', '.css', '.js', '.xml', '.json', '.webmanifest'].includes(ext)) continue;
  files++;
  const before = fs.readFileSync(f, 'utf8');
  let s = before.replace(ORIGIN, `${origin}${b}/`);
  if (ext === '.html') {
    s = s.replace(ATTR, `$1${b}/`).replace(SRCSET, (_m, pre, v) =>
      `${pre}${v.split(',').map((part) => part.replace(new RegExp(`^(\\s*)/${notPrefixed}`), `$1${b}/`)).join(',')}"`);
  }
  if (ext === '.css' || ext === '.html') s = s.replace(CSSURL, `url($1${b}/`);
  if (s !== before) { fs.writeFileSync(f, s); changed++; }
}
// The domain root (Durga Puja site) owns robots.txt and sitemaps; emit nothing that could conflict.
const removed = [];
for (const name of fs.readdirSync(outDir)) if (name === 'robots.txt' || /^sitemap.*\.xml$/.test(name)) { fs.rmSync(path.join(outDir, name)); removed.push(name); }

// Guard: fail if any root-relative URL escaped the prefix.
const leaks = [];
for (const f of walk(outDir).filter((x) => x.endsWith('.html'))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(new RegExp(`\\s(?:href|src|action)=["']/${notPrefixed}[^"']*`, 'g'))) leaks.push(`${path.relative(outDir, f)}: ${m[0].trim()}`);
}
console.log(`[rewrite-base] ${changed}/${files} files rewritten for ${origin}${b}/; removed: ${removed.join(', ') || 'none'}`);
if (leaks.length) { console.error(`[rewrite-base] ${leaks.length} unprefixed URL(s):\n  ${leaks.slice(0, 20).join('\n  ')}`); process.exit(1); }
