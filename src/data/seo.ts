// Shared pieces for search and AI structured data (schema.org JSON-LD).
// The business and Katrina each get one stable @id, so every page can point
// at the same entities instead of repeating them.
import { BUSINESS, SERVICES, ALL_AREAS } from '../config';

export const SITE = 'https://thesteampros.com';
export const BUSINESS_ID = `${SITE}/#business`;
export const OWNER_ID = `${SITE}/#katrina`;
export const WEBSITE_ID = `${SITE}/#website`;

export const abs = (path: string) => new URL(path, SITE).href;

export const ownerSchema = {
  '@type': 'Person',
  '@id': OWNER_ID,
  name: 'Katrina Bowser',
  jobTitle: 'Owner and cleaning technician',
  url: abs('/my-promise/'),
  worksFor: { '@id': BUSINESS_ID },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'certification',
    name: 'IICRC certified',
    recognizedBy: { '@type': 'Organization', name: 'Institute of Inspection Cleaning and Restoration Certification (IICRC)' },
  },
  knowsAbout: ['Carpet cleaning', 'Upholstery cleaning', 'Tile and grout cleaning', 'Pet odor removal', 'Area rug cleaning'],
};

export function businessSchema(logoUrl: string, imageUrl: string) {
  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    alternateName: 'Jax Clean & Dry',
    description:
      'Local, woman owned upholstery, carpet, tile and grout, area rug and pet odor cleaning in Fernandina Beach, Amelia Island and Northeast Florida. The owner, Katrina Bowser, does every job herself. IICRC certified, in business over 20 years.',
    url: `${SITE}/`,
    logo: logoUrl,
    image: imageUrl,
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday'], opens: '09:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Thursday', opens: '09:30', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '09:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '13:00' },
    ],
    areaServed: ALL_AREAS.map((name) => ({ '@type': 'Place', name })),
    founder: { '@id': OWNER_ID },
    employee: { '@id': OWNER_ID },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS.googleRating,
      reviewCount: BUSINESS.googleReviewCount,
      bestRating: '5',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) },
      })),
    },
    sameAs: [BUSINESS.facebookUrl, BUSINESS.yelpUrl],
  };
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: BUSINESS.name,
  publisher: { '@id': BUSINESS_ID },
  inLanguage: 'en-US',
};

// Home > ... > this page. Each crumb is [name, path].
export function breadcrumbs(...crumbs: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'] as [string, string], ...crumbs].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}
