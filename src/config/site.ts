/**
 * Single source of truth for business details.
 * Every value here was confirmed by the owner or copied from ecopergola.ae (the main business site).
 * Do not add awards, certifications, ratings or statistics here unless the owner confirms them.
 */
export const SITE = {
  name: 'Dubai Pergola',
  legalName: 'Eco Pergola Technical Services LLC',
  url: (import.meta.env.PUBLIC_SITE_URL || 'https://dubaipergola.com').replace(/\/$/, ''),
  locale: 'en_AE',
  tagline: 'Aluminium pergolas, louvered roofs and glass rooms for Dubai homes and venues',
  description:
    'Design, fabrication and installation of aluminium, louvered, motorized and glass-roof pergolas and glass rooms across Dubai and the UAE.',

  // Contact: WhatsApp and calls share one number (confirmed by the owner 2026-12-10).
  phoneDisplay: '+971 55 339 9107',
  phoneE164: '+971553399107',
  whatsappDigits: '971553399107',
  email: 'info@ecopergola.ae',
  emailAlt: 'info@ecosmartline.com',

  // Published on ecopergola.ae (main business site).
  address: {
    street: 'Al Quoz Industrial Area 3',
    locality: 'Dubai',
    country: 'AE',
    poBox: '390774',
  },
  hours: { days: 'Monday to Saturday', open: '08:00', close: '18:00', label: 'Mon to Sat, 8:00 am to 6:00 pm' },

  sister: {
    main: { name: 'Eco Pergola', url: 'https://ecopergola.ae/' },
    smartline: { name: 'Eco Smart Line', url: 'https://www.ecosmartline.com/' },
  },

  serviceAreas: [
    'Palm Jumeirah', 'Dubai Hills Estate', 'Arabian Ranches', 'Jumeirah', 'Al Barsha', 'Emirates Hills',
    'Jumeirah Golf Estates', 'Jumeirah Park', 'Tilal Al Ghaf', 'Mudon', 'DAMAC Hills', 'Al Furjan', 'The Springs and The Meadows',
    'Jumeirah Village', 'Dubai Marina', 'Business Bay', 'Downtown Dubai',
  ],

  analytics: {
    ga4: import.meta.env.PUBLIC_GA4_ID || '',
    gtm: import.meta.env.PUBLIC_GTM_ID || '',
    clarity: import.meta.env.PUBLIC_CLARITY_ID || '',
    googleVerification: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    bingVerification: import.meta.env.PUBLIC_BING_SITE_VERIFICATION || '',
  },
} as const;

export const telHref = `tel:${SITE.phoneE164}`;
export const mailHref = (subject = 'Pergola enquiry') =>
  `mailto:${SITE.email}?cc=${SITE.emailAlt}&subject=${encodeURIComponent(subject)}`;
export const waHref = (message = 'Hello, I would like a quote for a pergola in Dubai.') =>
  `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(message)}`;
export const abs = (path: string) => new URL(path, SITE.url + '/').toString();
