#!/usr/bin/env node
/**
 * Static SEO + integrity checks on the built site (no dependencies).
 * Usage: node scripts/check-site.mjs dist
 * Exits non-zero on errors. Used in CI and before every deploy.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] || 'dist';
const SITE = 'https://dubaipergola.com';
const NOINDEX_OK = new Set(['/thank-you/', '/404/']);
const errors = [], warnings = [];
const err = (p, m) => errors.push(`${p}: ${m}`);
const warn = (p, m) => warnings.push(`${p}: ${m}`);

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(root);
// Search-engine ownership files (e.g. public/google<token>.html) are not site pages.
const html = files.filter((f) => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f.split(/[\\/]/).pop()));
const toPath = (f) => { const r = '/' + relative(root, f).replace(/\\/g, '/'); return r === '/404.html' ? '/404/' : r.replace(/index\.html$/, ''); };
const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('#')[0].split('?')[0]);
  if (clean.endsWith('/')) return existsSync(join(root, clean, 'index.html'));
  return existsSync(join(root, clean));
};
const pick = (s, re) => (s.match(re) || [])[1];
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);

const titles = new Map(), descs = new Map();
const indexable = new Set();

for (const f of html) {
  const p = toPath(f);
  const s = readFileSync(f, 'utf8');
  const title = pick(s, /<title>([^<]*)<\/title>/);
  const desc = pick(s, /<meta name="description" content="([^"]*)"/);
  const canonical = pick(s, /<link rel="canonical" href="([^"]*)"/);
  const robots = pick(s, /<meta name="robots" content="([^"]*)"/) || '';
  const h1s = (s.match(/<h1[\s>]/g) || []).length;

  if (!title) err(p, 'missing <title>');
  else { if (title.length > 65) warn(p, `title ${title.length} chars`); (titles.get(title) || titles.set(title, []).get(title)).push(p); }
  if (!desc) err(p, 'missing meta description');
  else { if (desc.length < 70 || desc.length > 170) warn(p, `description ${desc.length} chars`); (descs.get(desc) || descs.set(desc, []).get(desc)).push(p); }
  if (!canonical) err(p, 'missing canonical');
  else if (canonical !== SITE + p) err(p, `canonical ${canonical} != ${SITE + p}`);
  if (robots.includes('noindex')) { if (!NOINDEX_OK.has(p)) err(p, 'unexpected noindex'); } else indexable.add(p);
  if (h1s !== 1) err(p, `${h1s} <h1> elements`);
  if (!/<html lang="/.test(s)) err(p, 'missing html lang');
  if (!/property="og:image"/.test(s)) warn(p, 'missing og:image');

  // JSON-LD
  for (const block of all(s, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(block); if (!j['@context']) err(p, 'JSON-LD without @context'); } catch (e) { err(p, 'invalid JSON-LD: ' + e.message); }
  }
  // Images need alt (SVG role=img needs title)
  for (const tag of s.match(/<img\b[^>]*>/g) || []) if (!/\salt="/.test(tag)) err(p, 'img without alt: ' + tag.slice(0, 80));
  // Internal links
  for (const href of all(s, /<a\b[^>]*href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#|javascript:)/.test(href)) {
      if (href.startsWith(SITE)) warn(p, `absolute internal link ${href}`);
      continue;
    }
    if (!href.startsWith('/')) { warn(p, `relative link ${href}`); continue; }
    const base = href.split('#')[0].split('?')[0];
    if (!base.endsWith('/') && !/\.[a-z0-9]+$/i.test(base)) err(p, `link without trailing slash: ${href}`);
    if (!exists(href)) err(p, `broken link: ${href}`);
  }
  // Assets referenced
  for (const src of all(s, /(?:src|href)="(\/_astro\/[^"]+)"/g)) if (!exists(src)) err(p, `missing asset ${src}`);
}

for (const [t, ps] of titles) if (ps.length > 1) err(ps.join(', '), `duplicate title "${t}"`);
for (const [d, ps] of descs) if (ps.length > 1) err(ps.join(', '), `duplicate description`);

// Sitemap
const smIndex = join(root, 'sitemap-index.xml');
if (!existsSync(smIndex)) err('sitemap', 'sitemap-index.xml missing');
else {
  const urls = files.filter((f) => /sitemap-\d+\.xml$/.test(f)).flatMap((f) => all(readFileSync(f, 'utf8'), /<loc>([^<]+)<\/loc>/g));
  const inMap = new Set(urls.map((u) => u.replace(SITE, '')));
  for (const u of inMap) { if (!exists(u)) err('sitemap', `URL not built: ${u}`); if (!indexable.has(u)) err('sitemap', `non-indexable URL in sitemap: ${u}`); }
  for (const p of indexable) if (!inMap.has(p)) err('sitemap', `indexable page missing from sitemap: ${p}`);
  console.log(`sitemap: ${inMap.size} URLs`);
}
// robots.txt
const robots = existsSync(join(root, 'robots.txt')) ? readFileSync(join(root, 'robots.txt'), 'utf8') : '';
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) err('robots.txt', 'missing Sitemap line');
if (/Disallow:\s*\/\s*$/m.test(robots)) err('robots.txt', 'blocks entire site');
for (const req of ['/_astro/', '/pergolas/', '/guides/']) if (robots.includes(`Disallow: ${req}`)) err('robots.txt', `blocks ${req}`);

console.log(`pages: ${html.length}, indexable: ${indexable.size}`);
warnings.forEach((w) => console.log('WARN ', w));
errors.forEach((e) => console.log('ERROR', e));
// Hosting has 1 GB of disk: keep the whole build small, and no single image huge.
const MAX_DIST_MB = 60, MAX_FILE_KB = 600;
const total = files.reduce((n, f) => n + statSync(f).size, 0);
console.log(`build size: ${(total / 1048576).toFixed(1)} MB`);
if (total > MAX_DIST_MB * 1048576) err('/', `build is ${(total / 1048576).toFixed(0)} MB (limit ${MAX_DIST_MB} MB). Shrink images before deploying.`);
for (const f of files) if (/\.(png|jpe?g|webp|avif|gif)$/i.test(f) && statSync(f).size > MAX_FILE_KB * 1024) err('/' + relative(root, f), `image is ${Math.round(statSync(f).size / 1024)} KB (limit ${MAX_FILE_KB} KB)`);
console.log(errors.length ? `\n${errors.length} error(s)` : '\nAll checks passed');
process.exit(errors.length ? 1 : 0);
