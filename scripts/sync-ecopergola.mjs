#!/usr/bin/env node
/**
 * Syncs completed projects (details + photos) from the main company website, ecopergola.ae,
 * into this site. Runs on a schedule in GitHub Actions (.github/workflows/sync-projects.yml).
 *
 *   node scripts/sync-ecopergola.mjs            # update src/data/eco-projects.json + src/assets/projects/
 *   node scripts/sync-ecopergola.mjs --dry-run  # only print what was found
 *
 * Rules:
 * - Only real projects published on ecopergola.ae are used. Nothing is invented: titles, service, location,
 *   year and scope are copied as published there.
 * - Only pergola and glass-room / sliding-glass related projects are kept (see groupOf), so the site stays on topic.
 * - If ecopergola.ae cannot be read (down, blocked, layout changed), the script exits with an error and
 *   leaves the existing data untouched, so the live site never loses its projects.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const BASE = 'https://ecopergola.ae';
const DRY = process.argv.includes('--dry-run');
const MAX_PHOTOS = 8;
const DATA_FILE = new URL('../src/data/eco-projects.json', import.meta.url);
const IMG_DIR = new URL('../src/assets/projects/', import.meta.url);
const UA = 'Mozilla/5.0 (compatible; DubaiPergolaSync/1.0; +https://dubaipergola.com/)';

// ecopergola.ae service categories that belong on a pergola site (group "pergola").
const PERGOLA_SERVICES = ['pergolas', 'louvers', 'skylights & domes'];
// Projects in other categories count as pergola work when their published scope mentions it.
const PERGOLA_SCOPE = /pergola|gazebo|glass room|louver|louvre|skylight|canopy|sun ?room|winter ?garden/i;
// Glass and aluminium categories that match this site's glass rooms / sliding glass pages (group "glass").
// Everything else (curtain walls, cladding, handrails, metal works, showers) stays on ecopergola.ae only.
const GLASS_SERVICES = ['doors and windows', 'glass partitions'];

// ecopergola.ae service / scope words -> dubaipergola.com service slugs (for "related service" links).
const SERVICE_MAP = [
  [/bio ?climat|louver|louvre/i, 'louvered-pergolas'],
  [/motori[sz]ed|automatic/i, 'motorized-pergolas'],
  [/glass room|gazebo|sun ?room|winter ?garden/i, 'glass-rooms'],
  [/sliding|folding|bi-?fold/i, 'sliding-glass-enclosures'],
  [/skylight|dome|glass roof/i, 'glass-roof-pergolas'],
  [/restaurant|cafe|café|lounge|hotel/i, 'restaurant-hotel-pergolas'],
  [/villa/i, 'villa-pergolas'],
  [/pergola/i, 'aluminium-pergolas'],
];

const decode = (s = '') =>
  s.replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&middot;|&#183;/g, '·')
    .replace(/\s+/g, ' ').trim();

const SMALL = new Set(['and', 'or', 'of', 'at', 'in', 'the', 'a', 'to', 'for', 'on', 'by']);
export const titleCase = (s) =>
  s.toLowerCase().split(' ').map((w, i) => {
    if (/\d/.test(w) && /[a-z]/.test(w) && w.length <= 6) return w.toUpperCase(); // codes like C038, B4, 2B
    if (i > 0 && SMALL.has(w)) return w;
    return w.replace(/(^|[-(&/])([a-z])/g, (_, p, c) => p + c.toUpperCase());
  }).join(' ');

async function get(path) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(BASE + path, { headers: { 'user-agent': UA, accept: 'text/html,image/webp,*/*' } });
      if (res.ok) return res;
      if (res.status === 404) return null;
      console.warn(`  ${res.status} ${path} (attempt ${attempt})`);
    } catch (e) {
      console.warn(`  ${e.message} ${path} (attempt ${attempt})`);
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
  throw new Error(`Could not read ${BASE}${path}`);
}

/** Listing page -> [{ slug, tag, location }] */
export function parseListing(html) {
  const out = [];
  for (const m of html.matchAll(/<a class="pcard[^"]*" href="\/projects\/([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const tag = decode(m[2].match(/class="ptag"[^>]*>([\s\S]*?)<\/span>/)?.[1]);
    const location = decode(m[2].match(/<small[^>]*>([\s\S]*?)<\/small>/)?.[1]);
    out.push({ slug: m[1], tag, location });
  }
  return out;
}

/** Project page -> details + photo URLs */
export function parseProject(html) {
  const title = decode(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]);
  const facts = {};
  for (const m of html.matchAll(/<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/g)) facts[decode(m[1]).toLowerCase()] = decode(m[2]);
  const about = html.match(/About this project<\/h2>\s*([\s\S]*?)<\/div>/)?.[1] ?? '';
  const scope = decode(about);
  const photos = [];
  for (const m of html.matchAll(/class="ps-slide"[^>]*?data-src="(\/uploads\/projects\/[^"?]+)[^"]*"[^>]*?(?:data-cap="([^"]*)")?/g)) {
    if (!photos.some((p) => p.src === m[1])) photos.push({ src: m[1] });
  }
  if (!photos.length) {
    // Fallback if the slider markup changes: any full-size upload image on the page.
    for (const m of html.matchAll(/src="(\/uploads\/projects\/[^"?]+?)(?:\?[^"]*)?"/g)) {
      if (!/-sm\.\w+$/.test(m[1]) && !photos.some((p) => p.src === m[1])) photos.push({ src: m[1] });
    }
  }
  return { title, facts, scope, photos };
}

/** 'pergola' | 'glass' | null (not shown on this site) */
export function groupOf(service, scope) {
  const s = (service || '').toLowerCase();
  if (PERGOLA_SERVICES.includes(s) || PERGOLA_SCOPE.test(scope || '')) return 'pergola';
  if (GLASS_SERVICES.includes(s)) return 'glass';
  return null;
}

export function relatedServices(text, group = 'pergola') {
  const slugs = [];
  if (group === 'glass') slugs.push(/partition/i.test(text) ? 'glass-rooms' : 'sliding-glass-enclosures');
  for (const [re, slug] of SERVICE_MAP) {
    if (group === 'glass' && /pergolas$/.test(slug)) continue; // a door/window job is not a pergola reference
    if (re.test(text) && !slugs.includes(slug)) slugs.push(slug);
  }
  return slugs.slice(0, 3);
}

async function main() {
  // 1. Listing pages
  const listed = [];
  for (let page = 1; page <= 30; page++) {
    const res = await get(page === 1 ? '/projects' : `/projects?page=${page}`);
    if (!res) break;
    const items = parseListing(await res.text()).filter((i) => !listed.some((l) => l.slug === i.slug));
    if (!items.length) break;
    listed.push(...items);
  }
  if (!listed.length) throw new Error('No projects found on ecopergola.ae/projects (blocked or layout changed). Keeping existing data.');
  console.log(`Found ${listed.length} projects on ecopergola.ae`);

  // 2. Project pages
  const projects = [];
  for (const item of listed) {
    const res = await get(`/projects/${item.slug}`);
    if (!res) continue;
    const p = parseProject(await res.text());
    const service = p.facts.service || item.tag.split('·')[0].trim();
    if (!p.title || !p.photos.length) { console.log(`  skip ${item.slug}: no title/photos`); continue; }
    const group = groupOf(service, p.scope);
    if (!group) { console.log(`  skip ${item.slug}: ${service} (not pergola or glass-room related)`); continue; }
    const location = titleCase(p.facts.location || item.location || '');
    const year = (p.facts.completed || item.tag.match(/\b(20\d\d)\b/)?.[1] || '').trim();
    const scopeItems = p.scope ? p.scope.split(/\s*[,;\n]\s*/).map((s) => s.trim()).filter(Boolean) : [];
    projects.push({
      slug: item.slug,
      title: titleCase(p.title),
      service,
      group,
      location: location || undefined,
      year: year || undefined,
      scope: scopeItems,
      related: relatedServices(`${service} ${p.scope} ${p.title}`, group),
      sourceUrl: `${BASE}/projects/${item.slug}`,
      photos: p.photos.slice(0, MAX_PHOTOS).map((ph, i) => ({ url: BASE + ph.src, file: `${item.slug}/${String(i + 1).padStart(2, '0')}.${ph.src.split('.').pop()}` })),
    });
    console.log(`  keep ${item.slug}: ${group} / ${service}, ${p.photos.length} photos`);
  }
  if (!projects.length) throw new Error('No relevant projects parsed. Keeping existing data.');
  if (DRY) { console.log(JSON.stringify(projects, null, 2)); return; }

  // 3. Photos (download new ones; remove photos of projects that are no longer published)
  mkdirSync(IMG_DIR, { recursive: true });
  for (const p of projects) {
    mkdirSync(new URL(`${p.slug}/`, IMG_DIR), { recursive: true });
    const wanted = new Set(p.photos.map((ph) => ph.file.split('/')[1]));
    const prev = readPrev().find((x) => x.slug === p.slug);
    for (const ph of p.photos) {
      const out = new URL(ph.file, IMG_DIR);
      const prevPh = prev?.photos.find((x) => x.file === ph.file);
      if (existsSync(out) && prevPh?.url === ph.url) continue;
      const res = await get(ph.url.replace(BASE, ''));
      if (!res) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 2000) { console.warn(`  tiny image skipped ${ph.url}`); continue; }
      writeFileSync(out, buf);
      console.log(`  photo ${ph.file} (${Math.round(buf.length / 1024)} KB)`);
    }
    for (const f of readdirSync(new URL(`${p.slug}/`, IMG_DIR))) if (!wanted.has(f)) rmSync(new URL(`${p.slug}/${f}`, IMG_DIR));
  }
  const keep = new Set(projects.map((p) => p.slug));
  for (const d of readdirSync(IMG_DIR)) if (!d.startsWith('.') && !keep.has(d)) { rmSync(new URL(`${d}/`, IMG_DIR), { recursive: true, force: true }); console.log(`  removed ${d}`); }

  // Keep only photos that actually downloaded.
  for (const p of projects) p.photos = p.photos.filter((ph) => existsSync(new URL(ph.file, IMG_DIR)));
  const final = projects.filter((p) => p.photos.length);
  writeFileSync(DATA_FILE, JSON.stringify(final, null, 2) + '\n');
  console.log(`Saved ${final.length} projects to src/data/eco-projects.json`);
}

let prevCache;
function readPrev() {
  if (!prevCache) prevCache = existsSync(DATA_FILE) ? JSON.parse(readFileSync(DATA_FILE, 'utf8')) : [];
  return prevCache;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
