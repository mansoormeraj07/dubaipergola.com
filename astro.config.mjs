// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
      changefreq: 'monthly',
      lastmod: new Date(),
    }),
  ],
  image: { responsiveStyles: true },
});
