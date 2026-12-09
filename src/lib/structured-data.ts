import { site } from '@/data/site';

const ORG_ID = `${site.url}/#organization`;

/** The schema.org nodes every page shares: the organisation and the website. */
export const siteGraph = [
  {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/yesterday/assets/brand/YODA-Longevity-Wordmark-starlight.svg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.street}, ${site.address.locality}`,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
  },
  {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  },
] as const;

/** A JSON-LD document from schema.org nodes, safe to put inside a <script> element. */
export const jsonLd = (graph: readonly object[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
