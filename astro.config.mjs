// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Real lastmod dates for guides (from front matter). Other pages get no lastmod: stamping every URL with
// the build date (builds run daily for the project sync) teaches Google to ignore our lastmod values.
const GUIDE_DATES = Object.fromEntries(
  readdirSync('./src/content/guides').filter((f) => f.endsWith('.md')).map((f) => {
    const fm = readFileSync(`./src/content/guides/${f}`, 'utf8');
    const d = (fm.match(/^updated:\s*(\S+)/m) || fm.match(/^published:\s*(\S+)/m) || [])[1];
    return [`/guides/${f.replace(/\.md$/, '')}/`, d];
  }),
);

const NOINDEX = ['/thank-you/', '/404/'];

export default defineConfig({
  site: 'https://dubaipergola.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.endsWith(p)),
      serialize(item) {
        const d = GUIDE_DATES[new URL(item.url).pathname];
        if (d) item.lastmod = new Date(d).toISOString();
        return item;
      },
    }),
  ],
  image: { responsiveStyles: true },
});
