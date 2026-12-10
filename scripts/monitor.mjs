#!/usr/bin/env node
/**
 * Live-site SEO & uptime monitor (no dependencies, Node 20+).
 * Usage: node scripts/monitor.mjs https://dubaipergola.com
 * Checks: uptime, HTTPS + www redirects, robots.txt, sitemap validity, every sitemap URL (200, canonical, no
 * accidental noindex, title/description present), broken internal links, and response time.
 * Read-only: it never changes the site. Exit code 1 when a problem is found.
 */
const base = (process.argv[2] || 'https://dubaipergola.com').replace(/\/$/, '');
const host = new URL(base).host;
const problems = [];
const ok = (m) => console.log('OK   ', m);
const bad = (m) => { problems.push(m); console.log('FAIL ', m); };
const UA = 'dubaipergola-monitor/1.0';

async function get(url, opts = {}) {
  const t = Date.now();
  const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA }, ...opts });
  return { res, ms: Date.now() - t, text: opts.method === 'HEAD' ? '' : await res.text() };
}

try {
  const home = await get(base + '/');
  home.res.status === 200 ? ok(`home 200 in ${home.ms} ms`) : bad(`home returned ${home.res.status}`);
  if (home.ms > 3000) bad(`home slow: ${home.ms} ms`);

  for (const [from, label] of [[`http://${host}/`, 'http→https'], [`https://www.${host}/`, 'www→non-www'], [`http://www.${host}/`, 'http www→https non-www']]) {
    try {
      const r = await get(from);
      const loc = r.res.headers.get('location') || '';
      [301, 308].includes(r.res.status) && loc.startsWith(base + '/') ? ok(`${label} ${r.res.status} → ${loc}`) : bad(`${label}: got ${r.res.status} ${loc}`);
    } catch (e) { bad(`${label}: ${e.message}`); }
  }

  const robots = await get(base + '/robots.txt');
  if (robots.res.status !== 200) bad(`robots.txt ${robots.res.status}`);
  else {
    if (/^Disallow:\s*\/\s*$/m.test(robots.text)) bad('robots.txt blocks the whole site');
    robots.text.includes(`Sitemap: ${base}/sitemap-index.xml`) ? ok('robots.txt references sitemap') : bad('robots.txt missing Sitemap line');
  }

  const idx = await get(base + '/sitemap-index.xml');
  if (idx.res.status !== 200) throw new Error(`sitemap-index.xml ${idx.res.status}`);
  const maps = [...idx.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let urls = [];
  for (const m of maps) { const s = await get(m); if (s.res.status !== 200) bad(`${m} ${s.res.status}`); urls.push(...[...s.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])); }
  ok(`sitemap lists ${urls.length} URLs`);

  const links = new Set();
  for (const u of urls) {
    const r = await get(u);
    if (r.res.status !== 200) { bad(`${u} → ${r.res.status}`); continue; }
    const canon = (r.text.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canon !== u) bad(`${u} canonical is ${canon}`);
    if (/<meta name="robots" content="[^"]*noindex/.test(r.text) || /noindex/i.test(r.res.headers.get('x-robots-tag') || '')) bad(`${u} is noindex but in sitemap`);
    if (!/<title>[^<]{10,}<\/title>/.test(r.text)) bad(`${u} missing title`);
    if (!/<meta name="description" content="[^"]{50,}"/.test(r.text)) bad(`${u} missing description`);
    for (const m of r.text.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)) links.add(m[1]);
  }
  for (const l of links) {
    const r = await get(base + l, { method: 'HEAD' });
    if (r.res.status >= 400) bad(`broken internal link ${l} → ${r.res.status}`);
  }
  ok(`checked ${links.size} internal links`);

  const nf = await get(base + '/this-page-should-not-exist-' + Date.now() + '/');
  nf.res.status === 404 ? ok('unknown URLs return 404') : bad(`unknown URL returned ${nf.res.status} (soft 404?)`);
} catch (e) { bad(`monitor error: ${e.message}`); }

console.log(problems.length ? `\n${problems.length} problem(s) found` : '\nAll live checks passed');
process.exit(problems.length ? 1 : 0);
