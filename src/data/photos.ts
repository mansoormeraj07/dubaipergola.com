/**
 * Photo manifest. Files live in src/assets/photos/ and are optimised at build time (AVIF/WebP, responsive sizes).
 * Until a file exists, pages fall back to original line illustrations, so nothing unverified is ever shown.
 *
 * Only add photos that are (a) the company's own work or (b) properly licensed. Set `ownProject` honestly:
 * when false, the caption says the image is illustrative and it must not appear in the Projects section.
 * `source` lets scripts/import-photos.mjs download approved originals from the company's main website.
 */
export interface PhotoEntry {
  file: string;
  alt: string;
  caption?: string;
  ownProject: boolean;
  source?: string;
}

export const PHOTOS: Record<string, PhotoEntry> = {
  'hero-louvered': {
    file: 'louvered-aluminium-pergola-led-terrace-dubai.webp',
    alt: 'Louvered aluminium pergola with LED lighting on a waterfront terrace in Dubai',
    ownProject: false, // confirm with the owner before switching to true
    source: 'https://ecopergola.ae/assets/img/hero-louvered-pergola-dubai-1920.webp',
  },
  'neem-lounge': {
    file: 'neem-lounge-restaurant-pergola-dubai.webp',
    alt: 'Pergola over the outdoor seating at Neem Lounge Restaurant and Cafe',
    caption: 'Neem Lounge Restaurant & Cafe, pergola terrace',
    ownProject: true,
    source: 'https://ecopergola.ae/uploads/projects/24/neem-lounge-restaurant-cafe-dadb4c-sm.webp',
  },
};
