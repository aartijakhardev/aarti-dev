import type { Metadata } from 'next';
import ServicePage from '@/components/ServicePage';
import { getPillar } from '@/data/pillars';
import { getService } from '@/data/services';
import { site } from '@/data/site';

const SLUG = 'custom-software-development';
const pillar = getPillar(SLUG)!;
const service = getService(SLUG)!;
const url = `${site.url}/${SLUG}`;

export const metadata: Metadata = {
  title: pillar.metaTitle,
  description: pillar.metaDescription,
  alternates: { canonical: url },
  openGraph: {
    title: `${pillar.metaTitle} | ${site.name}`,
    description: pillar.metaDescription,
    url,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${pillar.metaTitle} | ${site.name}`,
    description: pillar.metaDescription,
  },
};

/**
 * Service schema tells Google what is offered and by whom. Breadcrumbs let
 * the result render with a path rather than a bare URL.
 */
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pillar.metaTitle,
    description: pillar.metaDescription,
    serviceType: service.title,
    url,
    provider: {
      '@type': 'Organization',
      name: site.name,
      url: site.url,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title,
      itemListElement: pillar.capabilities.items.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name: service.title, item: url },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePage pillar={pillar} />
    </>
  );
}
