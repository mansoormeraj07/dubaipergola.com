/**
 * Completed projects synced automatically from the main company website (ecopergola.ae)
 * by scripts/sync-ecopergola.mjs (scheduled GitHub Action). Do not edit eco-projects.json by hand:
 * edit the project on ecopergola.ae and the next sync brings it here.
 */
import raw from './eco-projects.json';

export interface EcoProject {
  slug: string;
  title: string;
  service: string; // category as published on ecopergola.ae
  group: 'pergola' | 'glass';
  location?: string;
  year?: string;
  scope: string[];
  related: string[]; // dubaipergola.com service slugs
  sourceUrl: string;
  photos: { url: string; file: string }[];
}

export const ECO_PROJECTS = raw as EcoProject[];

/** Title with location, e.g. "Private Villa, Dubai Hills" (unless the title already names it). */
export const projectName = (p: EcoProject) =>
  p.location && !p.title.toLowerCase().includes(p.location.toLowerCase()) ? `${p.title}, ${p.location}` : p.title;

export const projectPath = (p: EcoProject) => `/projects/${p.slug}/`;

const GROUP_LABEL = { pergola: 'Pergola project', glass: 'Glass and aluminium project' } as const;
export const projectKind = (p: EcoProject) => `${GROUP_LABEL[p.group]} · ${p.service}`;

export const projectDescription = (p: EcoProject) => {
  const where = p.location ? ` in ${p.location}` : ' in the UAE';
  const when = p.year ? `, completed ${p.year}` : '';
  const scope = p.scope.length ? ` Scope: ${p.scope.slice(0, 4).join(', ').toLowerCase()}.` : '';
  return `${projectName(p)}: ${p.service.toLowerCase()} work by our team${where}${when}. ${p.photos.length} photos of the finished project.${scope}`.slice(0, 300);
};

export const projectsForService = (slug: string) => ECO_PROJECTS.filter((p) => p.related.includes(slug));
