/**
 * Completed projects, synced automatically from ecopergola.ae (see scripts/sync-projects.mjs).
 * Do not edit eco-projects.json by hand: the next sync overwrites it. Text on project pages is built only
 * from the published facts (title, service, location, year, scope list) so nothing is invented.
 */
import type { ImageMetadata } from 'astro';
import data from './eco-projects.json';
import { bySlug, type Service } from './services';

interface Raw { slug: string; title: string; service: string; location: string; year: string; scope: string[]; sourceUrl: string; images: string[] }
export interface Project extends Raw {
  name: string;            // unique display name
  path: string;
  photos: { img: ImageMetadata; alt: string }[];
  metaTitle: string;
  metaDescription: string;
  related: Service[];
  featured: boolean;       // pergola / glass room / sliding glass work: shown first and on service pages
}

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/eco-projects/*/*.{webp,jpg,jpeg,png}', { eager: true });
const raw = (data.projects as Raw[]).filter((p) => p.images.length);

const RULES: [RegExp, string[]][] = [
  [/pergola|louv|bioclimat|bio climat/, ['louvered-pergolas', 'aluminium-pergolas']],
  [/glass room|gazebo|winter garden|conservator/, ['glass-rooms']],
  [/sliding|folding|bi-?fold|glass door/, ['sliding-glass-enclosures']],
  [/restaurant|cafe|café|hotel|lounge/, ['restaurant-hotel-pergolas']],
  [/car ?park|parking|carport/, ['car-parking-pergolas']],
  [/skylight|glass roof/, ['glass-roof-pergolas']],
];
const lc = (s: string) => s.toLowerCase();
const relatedFor = (p: Raw) => {
  const hay = lc([p.title, p.service, ...p.scope].join(' '));
  const slugs = [...new Set(RULES.filter(([re]) => re.test(hay)).flatMap(([, s]) => s))];
  if (/villa/.test(lc(p.title)) && slugs.some((s) => s.includes('pergola'))) slugs.push('villa-pergolas');
  return slugs.map(bySlug).filter((s): s is Service => !!s).slice(0, 4);
};

// Unique names: "Private Villa" appears several times on the source, so add location, then service, then a number.
const count = (arr: string[], v: string) => arr.filter((x) => x === v).length;
const step1 = raw.map((p) => p.title);
const step2 = raw.map((p, i) => (count(step1, step1[i]) > 1 && p.location && !lc(p.title).includes(lc(p.location)) ? `${p.title}, ${p.location}` : step1[i]));
const step3 = raw.map((p, i) => (count(step2, step2[i]) > 1 && p.service ? `${step2[i]} (${p.service.toLowerCase()})` : step2[i]));
const names = step3.map((n, i) => (count(step3, n) > 1 ? `${n} ${step3.slice(0, i + 1).filter((x) => x === n).length}` : n));

const clip = (s: string, max: number) => (s.length <= max ? s : s.slice(0, max - 1).replace(/[\s,;:]+\S*$/, '') + '…');

export const PROJECTS: Project[] = raw.map((p, i) => {
  const name = names[i];
  const where = p.location ? ` in ${p.location}` : ' in the UAE';
  const svc = p.service ? p.service.toLowerCase() : 'aluminium and glass';
  const photos = p.images
    .map((f, n) => ({ img: files[`../assets/eco-projects/${p.slug}/${f}`]?.default, alt: `${name}: ${svc}${where}, photo ${n + 1} of ${p.images.length}` }))
    .filter((x): x is { img: ImageMetadata; alt: string } => !!x.img);
  const scopeTxt = p.scope.length ? ` Scope: ${p.scope.slice(0, 4).join(', ').toLowerCase()}.` : '';
  const related = relatedFor(p);
  return {
    ...p,
    name,
    path: `/projects/${p.slug}/`,
    photos,
    metaTitle: clip(lc(name).includes(lc(p.service || '§')) ? `${name} | Completed project` : `${name} | ${p.service || 'Project'}${p.location && !name.includes(p.location) ? `, ${p.location}` : ''}`, 65),
    metaDescription: clip(`${name}: ${svc} project by our team${where}${p.year ? `, completed ${p.year}` : ''}. ${photos.length} photo${photos.length === 1 ? '' : 's'} of the finished work.${scopeTxt}`, 160),
    related,
    featured: related.length > 0,
  };
}).filter((p) => p.photos.length);

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const OTHER = PROJECTS.filter((p) => !p.featured);
export const projectsForService = (slug: string, n = 3) => PROJECTS.filter((p) => p.related.some((s) => s.slug === slug)).slice(0, n);
export const SYNCED_AT = data.syncedAt as string | null;
