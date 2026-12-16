import { SITE, abs } from '../config/site';
import { SERVICES, servicePath } from './services';

export const ORG_ID = `${SITE.url}/#organization`;
export const BUSINESS_ID = `${SITE.url}/#business`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE.name,
  url: SITE.url + '/',
  logo: abs('/logo.png'),
  email: SITE.email,
  telephone: SITE.phoneE164,
  parentOrganization: { '@type': 'Organization', name: SITE.legalName, url: SITE.sister.main.url },
  contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.phoneE164, email: SITE.email, contactType: 'sales', areaServed: 'AE', availableLanguage: ['en'] }],
});

// Every field below is published on the main business website (ecopergola.ae).
export const localBusiness = () => ({
  '@type': 'HomeAndConstructionBusiness',
  '@id': BUSINESS_ID,
  name: SITE.name,
  url: SITE.url + '/',
  image: abs('/og-default.png'),
  telephone: SITE.phoneE164,
  email: SITE.email,
  parentOrganization: { '@id': ORG_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressCountry: SITE.address.country,
    postOfficeBoxNumber: SITE.address.poBox,
  },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: SITE.hours.open,
    closes: SITE.hours.close,
  }],
  areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pergolas and glass rooms',
    itemListElement: SERVICES.filter((s) => s.category === 'pergolas' || s.category === 'glass-aluminium').map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.navLabel, url: abs(servicePath(s)) },
    })),
  },
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url + '/',
  name: SITE.name,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
});

export const breadcrumbList = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const serviceSchema = (o: { name: string; description: string; path: string; serviceType: string; area?: string }) => ({
  '@type': 'Service',
  '@id': abs(o.path) + '#service',
  name: o.name,
  serviceType: o.serviceType,
  description: o.description,
  url: abs(o.path),
  provider: { '@id': ORG_ID },
  areaServed: o.area
    ? [{ '@type': 'Place', name: `${o.area}, Dubai`, containedInPlace: { '@type': 'City', name: 'Dubai' } }]
    : [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
});

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const articleSchema = (o: { title: string; description: string; path: string; published: Date; updated?: Date; image?: string }) => ({
  '@type': 'Article',
  headline: o.title,
  description: o.description,
  mainEntityOfPage: abs(o.path),
  datePublished: o.published.toISOString(),
  dateModified: (o.updated ?? o.published).toISOString(),
  image: o.image ?? abs('/og-default.png'),
  author: { '@type': 'Organization', name: SITE.name, url: SITE.url + '/' },
  publisher: { '@id': ORG_ID },
});
