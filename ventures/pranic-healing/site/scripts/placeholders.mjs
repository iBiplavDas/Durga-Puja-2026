#!/usr/bin/env node
// Lists every unresolved {{TOKEN}} (with file paths) and every "SETUP:" item still to configure.
// Usage: npm run placeholders            (real content: src/content)
//        CONTENT_SOURCE=fixtures npm run placeholders
//        npm run placeholders -- --strict (exit 1 if anything is unresolved)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, process.env.CONTENT_SOURCE === 'fixtures' ? 'fixtures/content' : 'src/content');
const founder = JSON.parse(fs.readFileSync(path.join(root, 'src/config/founder.json'), 'utf8'));
const SYSTEM = /^(PRICE:[a-z0-9-]+(:per_session)?|NEXT_MEDITATION|YEAR)$/;

const walk = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]) : []);

const unresolved = new Map(); // token → Set(files)
const unknown = [];
const files = [...walk(contentDir).filter((f) => f.endsWith('.md')), ...walk(path.join(root, 'src')).filter((f) => /\.(astro|ts)$/.test(f))];
for (const file of files) {
  const rel = path.relative(root, file);
  const text = fs.readFileSync(file, 'utf8').replace(/^\s*founder_confirm:.*$/gm, '');
  if (rel.endsWith('tokens.ts') || rel.includes('content.config')) continue;
  for (const m of text.matchAll(/\{\{([^{}]*)\}\}/g)) {
    const name = m[1];
    if (SYSTEM.test(name)) continue;
    if (!(name in founder)) { if (file.endsWith('.md')) unknown.push(`${rel}: {{${name}}}`); continue; }
    if (String(founder[name]).trim()) continue;
    if (!unresolved.has(name)) unresolved.set(name, new Set());
    unresolved.get(name).add(rel);
  }
}

const setup = [];
for (const rel of ['src/config/commerce.ts', 'src/config/analytics.ts']) {
  const lines = fs.readFileSync(path.join(root, rel), 'utf8').split('\n');
  lines.forEach((l, i) => {
    for (const m of l.matchAll(/['`]SETUP:([^'`]+)['`]/g)) setup.push(`${rel}:${i + 1}  ${m[1].replace('${CAL}', 'https://cal.com/YOUR-CAL-USERNAME')}`);
    const id = /^\s*(GTM_ID|CLARITY_ID|META_PIXEL_ID):\s*''/.exec(l);
    if (id) setup.push(`${rel}:${i + 1}  ${id[1]} is empty${id[1] === 'GTM_ID' ? ' (no tracking until set)' : ' (optional)'}`);
  });
}
if (!process.env.SITE_URL && !founder.DOMAIN) setup.push('SITE_URL env or DOMAIN in founder.json — canonical origin is https://example.com');

console.log(`Content: ${path.relative(root, contentDir)}\n`);
console.log(`Unresolved founder tokens (${unresolved.size}) — fill src/config/founder.json:`);
for (const [t, set] of [...unresolved].sort()) console.log(`  {{${t}}}\n    ${[...set].sort().join('\n    ')}`);
console.log(`\nSETUP items (${setup.length}):`);
for (const s of setup) console.log(`  ${s}`);
if (unknown.length) { console.log(`\nUnknown tokens (${unknown.length}) — these fail the build:`); for (const u of unknown) console.log(`  ${u}`); }
const open = unresolved.size + setup.length + unknown.length;
console.log(`\n${open === 0 ? 'All placeholders resolved.' : `${open} item(s) open.`}`);
if (process.argv.includes('--strict') && open > 0) process.exit(1);
