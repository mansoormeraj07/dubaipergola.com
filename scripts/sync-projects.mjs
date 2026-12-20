#!/usr/bin/env node
/**
 * Syncs completed projects (title, service, location, year, scope, link) from the main company website, ecopergola.ae.
 * Photos are NOT downloaded: dubaipergola.com links each project to its page on ecopergola.ae.
 *
 *   node scripts/sync-projects.mjs            # fetch and write src/data/eco-projects.json
 *   node scripts/sync-projects.mjs --dry-run  # fetch and print, change nothing
 *
 * Runs daily in GitHub Actions (.github/workflows/sync-projects.yml). If anything changed, the workflow
 * builds, checks and commits to main, then deploys.
 *
 * Safety rules:
 *  - Only facts published on ecopergola.ae are copied (title, service, location, year, scope list, photos).
 *  - If the source looks broken (no projects, or far fewer than last time), nothing is written and the run fails.
 *  - A project without at least one photo is skipped.
 */
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.SYNC_SOURCE || 'https://ecopergola.ae';
const DATA = join(ROOT, 'src/data/eco-projects.json');
const ASSETS = join(ROOT, 'src/assets/eco-projects');
const DRY = process.argv.includes('--dry-run');
const UA = 'Mozilla/5.0 (compatible; DubaiPergolaProjectSync/1.0; +https://dubaipergola.com/)';
const MAX_PAGES = 20;
const MAX_IMAGES = 12;
/** Hostinger/Cloudflare-style challenge pages served instead of the real page. */
const BOT_CHECK = /<title>\s*(One moment, please|Just a moment|Attention Required)/i;

// ───────────────────────── helpers ─────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, binary = false) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: binary ? 'image/*' : 'text/html' }, redirect: 'follow' });
      if (res.ok) return binary ? { type: res.headers.get('content-type') || '', buf: Buffer.from(await res.arrayBuffer()) } : await res.text();
      if (res.status === 404) return null;
      console.log(`  HTTP ${res.status} ${url} (try ${i + 1})`);
    } catch (e) {
      console.log(`  ${e.message} ${url} (try ${i + 1})`);
    }
    await sleep(1500 * (i + 1));
  }
  return null;
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', hellip: '…' };
export const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : ENT[e.toLowerCase()] ?? m);
export const text = (html) => decode(html.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, ' ').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li|h\d|dt|dd|tr|td|th|span|section|ul|ol)>/gi, '\n').replace(/<[^>]+>/g, ' '))
  .split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).join('\n');
const clean = (s) => text(s).replace(/\n/g, ' ').trim();

const KEEP_UPPER = new Set(['UAE', 'LLC', 'MBR', 'JVC', 'JLT', 'DIFC', 'RAK', 'II', 'III', 'IV', 'G+1', 'G+2']);
const SMALL = new Set(['and', 'at', 'in', 'of', 'the', 'on', 'by', 'for', 'to']);
/** "PRIVATE VILLA IN DUBAI HILLS" -> "Private Villa in Dubai Hills"; keeps codes such as C038, B4, 2B+G+16. */
export function titleCase(s) {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t !== t.toUpperCase()) return t; // already mixed case: trust the source
  return t.split(' ').map((w, i) => {
    if (KEEP_UPPER.has(w) || (/\d/.test(w) && !/[A-Z]{4,}/.test(w))) return w;
    const lw = w.toLowerCase();
    if (i > 0 && SMALL.has(lw)) return lw;
    return lw.replace(/(^|[-(/&'’])([a-z])/g, (m, a, b) => a + b.toUpperCase());
  }).join(' ');
}

// ───────────────────────── parsing ─────────────────────────
/** Project slugs linked from a listing page, in page order. */
export function listingSlugs(html) {
  const out = [];
  for (const m of html.matchAll(/href=["'](?:https?:\/\/(?:www\.)?ecopergola\.ae)?\/projects\/([a-z0-9][a-z0-9-]*)\/?["']/gi)) {
    const s = m[1].toLowerCase();
    if (!out.includes(s)) out.push(s);
  }
  return out;
}
export const pageLinks = (html) => [...new Set([...html.matchAll(/\/projects\?(?:[^"'#]*&(?:amp;)?)?page=(\d+)/gi)].map((m) => Number(m[1])))];

const meta = (html, key) => {
  const re1 = new RegExp(`<meta[^>]+(?:name|property)=["']${key}["'][^>]*content=["']([^"']*)["']`, 'i');
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${key}["']`, 'i');
  const m = html.match(re1) || html.match(re2);
  return m ? decode(m[1]).trim() : '';
};

/**
 * Value of a field in the "Project details" block, matched on the HTML tags so that navigation items such as
 * "Services" or the footer address can never match: <dt>Location</dt><dd>Dubai Hills</dd>, <span>Location:</span> <b>X</b>, ...
 */
export function field(html, label) {
  const re = new RegExp(`>\\s*${label}\\s*:?\\s*</[a-z0-9]+>\\s*(?:<[^>]+>\\s*)*([^<>]{2,80}?)\\s*<`, 'i');
  const m = html.match(re);
  return m ? decode(m[1]).trim() : '';
}

/** Scope-of-work bullet points under the "About this project" heading (or the first content list). */
function scopeList(html) {
  const at = html.search(/About (this|the) project|Scope of work|Project scope/i);
  if (at < 0) return [];
  const chunk = html.slice(at, at + 15000);
  const end = chunk.slice(20).search(/<h[1-3][\s>]|<\/section>|<footer/i);
  const part = end > 0 ? chunk.slice(0, end + 20) : chunk;
  const items = [...part.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => clean(m[1])).filter((s) => s && s.length < 120);
  if (items.length) return [...new Set(items)].slice(0, 20);
  // fall back to short lines of text (some templates use <p> or <br>)
  return text(part).split('\n').slice(1).filter((l) => l.length > 2 && l.length < 80 && !/^(about|project details|service|location|completed|photos?)\b/i.test(l)).slice(0, 12);
}

/** Photos of this project: full-size files in the /uploads/projects/<id>/ folder that holds the most of them. */
function photos(html, slug) {
  const found = [...html.matchAll(/\/uploads\/projects\/(\d+)\/([a-z0-9._-]+?\.(?:webp|jpe?g|png))/gi)].map((m) => ({ dir: m[1], file: m[2] }));
  if (!found.length) return [];
  const og = meta(html, 'og:image').match(/\/uploads\/projects\/(\d+)\//);
  const score = new Map();
  for (const f of found) if (!/-sm\./i.test(f.file)) score.set(f.dir, (score.get(f.dir) || 0) + 1);
  const stem = slug.split('-').slice(0, 2).join('-');
  let dir = og?.[1];
  if (!dir) dir = [...score.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  if (!dir) dir = found.find((f) => f.file.startsWith(stem))?.dir || found[0].dir;
  const files = found.filter((f) => f.dir === dir).map((f) => f.file);
  // full-size files, plus the full-size name of any thumbnail-only photo (a failed download is skipped later)
  const list = files.map((f) => f.replace(/-sm\./i, '.'));
  return [...new Set(list)].slice(0, MAX_IMAGES).map((file) => ({ dir, file }));
}

export function parseProject(html, slug) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  // Only look at the main content: from the H1 to "Related projects" or the footer.
  const start = h1 ? html.indexOf(h1[0]) : 0;
  let end = html.slice(start).search(/Related projects|More projects|<footer/i);
  const main = html.slice(start, end > 0 ? start + end : undefined);
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] ? decode(html.match(/<title>([^<]*)<\/title>/i)[1]).trim() : '';
  const desc = meta(html, 'description');
  // ecopergola.ae meta description: "<Service> by Eco Pergola in <place>[, completed <year>]. See N photos ..."
  // (it says "in Dubai" by default, so the place is only trusted from the title or the details block)
  const service = field(main, 'Service') || (desc.match(/^(.+?) by Eco Pergola\b/i) || [])[1] || (title.split('|')[1] || '').trim();
  const location = field(main, 'Location') || (title.match(/^.+? in (.+?) \|/i) || [])[1] || '';
  const year = (field(main, 'Completed') || field(main, 'Year') || (desc.match(/completed (\d{4})/i) || [])[1] || '').match(/\b(19|20)\d{2}\b/)?.[0] || '';
  const rawTitle = (h1 && clean(h1[1])) || title.split('|')[0].replace(/ in .*$/i, '') || slug.replace(/-/g, ' ');
  return {
    slug,
    title: titleCase(rawTitle),
    service: service && service.length > 2 ? titleCase(service).replace(/^./, (c) => c.toUpperCase()) : '',
    location: location ? titleCase(location) : '',
    year,
    scope: scopeList(main),
    sourceUrl: `${BASE}/projects/${slug}`,
    images: photos(html, slug),
  };
}

// ───────────────────────── main ─────────────────────────
async function main() {
  const previous = existsSync(DATA) ? JSON.parse(readFileSync(DATA, 'utf8')) : { projects: [] };

  // 1. Listing pages
  const slugs = [];
  let botCheck = false;
  const seen = new Set([1]);
  const queue = [1];
  while (queue.length && seen.size <= MAX_PAGES) {
    const n = queue.shift();
    const url = n === 1 ? `${BASE}/projects` : `${BASE}/projects?page=${n}`;
    let html = await get(url);
    let found = html ? listingSlugs(html) : [];
    // A blank, error or bot-check page (e.g. a Cloudflare challenge) has no project links. Wait and try again
    // before giving up, so one bad response does not fail the whole run.
    for (let t = 1; t <= 3 && !found.length; t++) {
      const what = html ? `${html.length} bytes, title "${(html.match(/<title>([^<]*)<\/title>/i) || [])[1] || ''}"` : 'no response';
      console.log(`listing page ${n}: 0 projects (${what}), retrying in ${30 * t}s`);
      await sleep(30000 * t);
      html = await get(url);
      found = html ? listingSlugs(html) : [];
    }
    if (html && !found.length && BOT_CHECK.test(html)) botCheck = true;
    if (!html) { console.log(`listing page ${n}: no response`); continue; }
    console.log(`listing page ${n}: ${found.length} projects`);
    for (const s of found) if (!slugs.includes(s)) slugs.push(s);
    for (const p of pageLinks(html)) if (!seen.has(p)) { seen.add(p); queue.push(p); }
  }

  // 2. Detail pages
  const projects = [];
  for (const slug of slugs) {
    const html = await get(`${BASE}/projects/${slug}`);
    if (!html) { console.log(`- ${slug}: page not available, skipped`); continue; }
    const p = parseProject(html, slug);
    if (!p.images.length) { console.log(`- ${slug}: no photos found, skipped`); continue; }
    console.log(`- ${slug}: "${p.title}" | ${p.service || '?'} | ${p.location || '?'} | ${p.year || '?'} | ${p.scope.length} scope | ${p.images.length} photos`);
    projects.push(p);
    await sleep(300);
  }

  // 3. Safety checks
  const prevCount = previous.projects.length;
  if (!projects.length && botCheck) {
    // The host's bot protection blocks some GitHub runner IPs at times. That is not a broken source, so skip
    // quietly (nothing written, no failure issue) and let the next daily run catch up.
    console.log('::warning::ecopergola.ae served its bot-check page ("One moment, please...") to this runner. Skipped; nothing written.');
    return;
  }
  if (!projects.length) { console.error('\nNo projects parsed. Source site may be down or its layout changed. Nothing written.'); process.exit(1); }
  if (prevCount >= 4 && projects.length < prevCount * 0.5) {
    console.error(`\nOnly ${projects.length} projects parsed (last sync had ${prevCount}). Looks like a source problem. Nothing written.`);
    process.exit(1);
  }
  if (DRY) { console.log(`\nDry run: ${projects.length} projects parsed.`); return; }

  // 4. No photos are downloaded: project cards link to the project (and its photos) on ecopergola.ae.
  //    Only the photo count is kept. Hosting has 1 GB of disk, so photos stay on the main site.
  if (existsSync(ASSETS)) { rmSync(ASSETS, { recursive: true, force: true }); console.log('removed old downloaded photos'); }
  const live = projects;

  // 5. Data file (syncedAt only changes when the content does, so unchanged runs make no commit)
  const body = live.map(({ slug, title, service, location, year, scope, sourceUrl, images }) => ({ slug, title, service, location, year, scope, sourceUrl, photos: images.length }));
  const same = JSON.stringify(body) === JSON.stringify(previous.projects);
  const out = { source: `${BASE}/projects`, syncedAt: same ? previous.syncedAt : new Date().toISOString().slice(0, 10), projects: body };
  writeFileSync(DATA, JSON.stringify(out, null, 2) + '\n');
  console.log(`\n${live.length} projects ${same ? '(no changes)' : 'written'} to src/data/eco-projects.json`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e); process.exit(1); });
