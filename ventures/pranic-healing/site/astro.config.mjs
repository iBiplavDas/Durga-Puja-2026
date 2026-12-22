// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import { pageRoute, isForcedNoindex } from './src/lib/routes.ts';

// Single canonical origin: SITE_URL env, else https://<DOMAIN from founder.json>, else example.com (blocked by STRICT_PLACEHOLDERS).
const founder = JSON.parse(fs.readFileSync(new URL('./src/config/founder.json', import.meta.url), 'utf8'));
const site = (process.env.SITE_URL || (founder.DOMAIN ? `https://${founder.DOMAIN}` : 'https://example.com')).replace(/\/$/, '');

// Pages whose frontmatter sets `noindex: true` are left out of the sitemap too.
const root = process.env.CONTENT_SOURCE === 'fixtures' ? './fixtures/content' : './src/content';
const pagesDir = path.resolve(root, 'pages');
const noindexPaths = new Set(
  fs.existsSync(pagesDir)
    ? fs.readdirSync(pagesDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
        .filter((f) => /\bnoindex:\s*true\b/.test(fs.readFileSync(path.join(pagesDir, f), "utf8")))
        // @ts-ignore – id is validated against PAGE_IDS at build time
        .map((f) => pageRoute(f.replace(/\.md$/, '')))
    : [],
);

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [
    sitemap({ filter: (page) => { const p = new URL(page).pathname; return !isForcedNoindex(p) && !noindexPaths.has(p); } }),
  ],
  // Cast: @tailwindcss/vite types resolve against a newer top-level vite than the one astro bundles.
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
});
