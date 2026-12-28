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
// Print what the server actually sent, so a failure can be diagnosed from the log alone
// (e.g. a firewall or bot-check page served instead of the site).
const show = (label, r) => {
  const h = r.res.headers;
  const keys = ['server', 'content-type', 'location', 'cf-ray', 'cf-mitigated', 'x-robots-tag'];
  console.log(`      ${label}: status ${r.res.status}; ` + keys.map((k) => h.get(k) && `${k}=${h.get(k)}`).filter(Boolean).join('; '));
  if (r.text) console.log('      first bytes: ' + JSON.stringify(r.text.slice(0, 300)));
};
const UA = 'dubaipergola-monitor/1.0';

async function get(url, opts = {}) {
  const t = Date.now();
  const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': UA }, ...opts });
  return { res, ms: Date.now() - t, text: opts.method === 'HEAD' ? '' : await res.text() };
}

try {
  const home = await get(base + '/');
  // The hosting's bot protection (Imunify360 / LiteSpeed) answers datacenter IPs such as GitHub runners with a
  // 200 "reload in 5 seconds" JavaScript check page instead of the site. Every later check would then fail for
  // the same reason, so report it once, clearly, and stop.
  const isBotCheck = (t) => /setTimeout\(function\(\)\s*\{\s*window\.location\.reload\(\)/.test(t) && !/<link rel="canonical"/.test(t);
  if (isBotCheck(home.text)) {
    bad('BLOCKED: the hosting bot protection served its "reload in 5 seconds" check page instead of the site, so nothing could be checked. ' +
      'This is not a site outage. Fix: ask the host to whitelist GitHub Actions / this monitor (user-agent ' + UA + ') in Imunify360, or run the monitor from elsewhere.');
    show('home', home);
    throw Object.assign(new Error('stopped'), { quiet: true });
  }
  home.res.status === 200 ? ok(`home 200 in ${home.ms} ms`) : bad(`home returned ${home.res.status}`);
  if (!/<link rel="canonical" href="[^"]*dubaipergola/.test(home.text)) { bad('home page is not the Astro site (no canonical tag)'); show('home', home); }
  if (home.ms > 3000) bad(`home slow: ${home.ms} ms`);

  for (const [from, label] of [[`http://${host}/`, 'http→https'], [`https://www.${host}/`, 'www→non-www'], [`http://www.${host}/`, 'http www→https non-www']]) {
    try {
      const r = await get(from);
      const loc = r.res.headers.get('location') || '';
      if ([301, 308].includes(r.res.status) && loc.startsWith(base + '/')) ok(`${label} ${r.res.status} → ${loc}`);
      else { bad(`${label}: got ${r.res.status} ${loc}`); show(label, r); }
    } catch (e) { bad(`${label}: ${e.message}`); }
  }

  const robots = await get(base + '/robots.txt');
  if (robots.res.status !== 200) bad(`robots.txt ${robots.res.status}`);
  else {
    // Only the groups that apply to every crawler (User-agent: *) or to Googlebot/Bingbot matter here.
    // A CDN may add 'Disallow: /' groups for AI crawlers, which is a separate, deliberate choice.
    const groups = robots.text.split(/\n(?=\s*user-agent:)/i);
    const blocking = groups.filter((g) => /user-agent:\s*(\*|googlebot|bingbot)\s*$/im.test(g) && /^\s*disallow:\s*\/\s*$/im.test(g));
    if (blocking.length) bad('robots.txt blocks the whole site for all crawlers, Googlebot or Bingbot');
    else if (/^\s*disallow:\s*\/\s*$/im.test(robots.text)) console.log('NOTE  robots.txt blocks some named crawlers completely (check they are only AI crawlers)');
    robots.text.includes(`Sitemap: ${base}/sitemap-index.xml`) ? ok('robots.txt references sitemap') : bad('robots.txt missing Sitemap line');
    if (blocking.length || !robots.text.includes('Sitemap:')) show('robots.txt', { ...robots, text: robots.text.slice(0, 1500) });
  }

  const idx = await get(base + '/sitemap-index.xml');
  if (idx.res.status !== 200) throw new Error(`sitemap-index.xml ${idx.res.status}`);
  const maps = [...idx.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let urls = [];
  for (const m of maps) { const s = await get(m); if (s.res.status !== 200) bad(`${m} ${s.res.status}`); urls.push(...[...s.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])); }
  if (urls.length) ok(`sitemap lists ${urls.length} URLs`);
  else { bad('sitemap lists 0 URLs'); show('sitemap-index.xml', idx); }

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
    if (l.startsWith('/cdn-cgi/')) continue; // Cloudflare's own links (it rewrites mailto: links), not pages of this site
    const r = await get(base + l, { method: 'HEAD' });
    if (r.res.status >= 400) bad(`broken internal link ${l} → ${r.res.status}`);
  }
  ok(`checked ${links.size} internal links`);

  const nf = await get(base + '/this-page-should-not-exist-' + Date.now() + '/');
  if (nf.res.status === 404) ok('unknown URLs return 404');
  else { bad(`unknown URL returned ${nf.res.status} (soft 404?)`); show('unknown URL', nf); }
} catch (e) { if (!e.quiet) bad(`monitor error: ${e.message}`); }

console.log(problems.length ? `\n${problems.length} problem(s) found` : '\nAll live checks passed');
process.exit(problems.length ? 1 : 0);
