/**
 * Completed projects, synced automatically from ecopergola.ae (see scripts/sync-projects.mjs).
 * Do not edit eco-projects.json by hand: the next sync overwrites it. Text is built only from the published
 * facts (title, service, location, year, scope list) so nothing is invented. No photos are hosted here:
 * every project links to its page (with photos) on ecopergola.ae.
 */
import data from './eco-projects.json';
import { bySlug, type Service } from './services';

interface Raw { slug: string; title: string; service: string; location: string; year: string; scope: string[]; sourceUrl: string; photos: number }
export interface Project extends Raw {
  name: string;            // unique display name
  heading: string;         // descriptive, keyword-rich heading, e.g. "Pergola at Neem Lounge Restaurant & Cafe, Dubai"
  url: string;             // project page on ecopergola.ae
  summary: string;
  related: Service[];
  featured: boolean;       // pergola / glass room / sliding glass work: shown first and on service pages
}

const raw = data.projects as Raw[];

// ecopergola.ae service category -> wording used in headings
const SERVICE_LABEL: Record<string, string> = {
  pergolas: 'Pergola', louvers: 'Aluminium louvres', 'skylights & domes': 'Skylight', 'doors and windows': 'Aluminium doors and windows',
  'curtain walls': 'Glass curtain wall', 'cladding works': 'Facade cladding', handrails: 'Handrails', 'architectural metal works': 'Architectural metal works',
  'glass partitions': 'Glass partitions', 'shower enclosures': 'Shower enclosures',
};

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

export const PROJECTS: Project[] = raw.map((p, i) => {
  const name = names[i];
  const label = SERVICE_LABEL[lc(p.service)] || p.service || 'Aluminium and glass project';
  // Location only when ecopergola.ae publishes one (never guessed).
  const where = p.location && !lc(p.title).includes(lc(p.location)) ? `, ${p.location}` : '';
  const heading = /^(facade|pergola|curtain wall|cladding)\b/i.test(p.title) ? `${p.title}${where}` : `${label} at ${p.title}${where}`;
  const scope = p.scope.length ? `${p.scope.slice(0, 4).join(', ')}.` : '';
  const related = relatedFor(p);
  return {
    ...p,
    name,
    heading,
    url: p.sourceUrl,
    summary: [scope, p.photos ? `${p.photos} photo${p.photos === 1 ? '' : 's'} on ecopergola.ae.` : ''].filter(Boolean).join(' '),
    related,
    featured: related.length > 0,
  };
});

// Headings must be unique ("Private Villa" repeats on the source): number the repeats.
const firstHeadings = PROJECTS.map((p) => p.heading);
PROJECTS.forEach((p, i) => {
  if (count(firstHeadings, firstHeadings[i]) > 1) p.heading = `${firstHeadings[i]} (${firstHeadings.slice(0, i + 1).filter((h) => h === firstHeadings[i]).length})`;
});

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const OTHER = PROJECTS.filter((p) => !p.featured);
export const projectsForService = (slug: string, n = 3) => PROJECTS.filter((p) => p.related.some((s) => s.slug === slug)).slice(0, n);
export const SYNCED_AT = data.syncedAt as string | null;

// Projects in a community, only where ecopergola.ae names it in the location or title (never guessed).
export const projectsForArea = (area: string, n = 3) => {
  const key = lc(area.replace(/ Estate$/, ''));
  return PROJECTS.filter((p) => lc(`${p.location} ${p.title}`).includes(key)).slice(0, n);
};
