import React from 'react';
import { BUSINESS_CONFIG } from '@/config/business';
import { SITE_CONFIG } from '@/config/site';

export const JsonLd: React.FC = () => {
  // Strictly verified business information only. No invented addresses, coordinates, or fake ratings.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BUSINESS_CONFIG.name,
    telephone: BUSINESS_CONFIG.phone,
    email: BUSINESS_CONFIG.email,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE',
    },
    areaServed: BUSINESS_CONFIG.location.emirates.map((emirate) => ({
      '@type': 'AdministrativeArea',
      name: `${emirate}, United Arab Emirates`,
    })),
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '1 Ton Pickup Transportation',
          description: 'Suitable for smaller goods, individual items and lighter transportation requirements up to 1,000 kg.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '2 Ton Pickup Transportation',
          description: 'A practical option for medium-sized cargo and residential or commercial transportation up to 2,000 kg.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '3 Ton Pickup Transportation',
          description: 'Maximum advertised capacity for larger cargo transportation requirements up to 3,000 kg.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Moving & Shifting Services',
          description: 'Residential and office furniture moving and shifting services across Dubai and the UAE.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Goods Transportation',
          description: 'Transportation of commercial stock, retail merchandise, and general cargo up to 3 tons.',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
