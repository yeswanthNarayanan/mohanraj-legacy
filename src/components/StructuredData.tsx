import React from 'react';

export default function StructuredData() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mohanraj-legacy.vercel.app').replace(/\/$/, '');

  // 1. Local Business & Flagship Showroom Schema (Crucial for Local Salem & Tamil Nadu Google Maps / Search ranking)
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['Store', 'HomeGoodsStore', 'JewelryStore', 'FurnitureStore'],
    '@id': `${siteUrl}/#store`,
    name: 'MOHANRAJ LEGACY — A Lifestyle & Luxury Collection',
    alternateName: 'Mohanraj Legacy Salem',
    description:
      'Premier luxury lifestyle destination in Salem, Tamil Nadu directly opposite Nirmal Skywin Mall. Artisanal fashion jewelry, crystal bracelets, bespoke handcrafted bamboo & hardwood furniture, and sculpted home décor with direct WhatsApp ordering and all-India doorstep delivery.',
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    image: [
      `${siteUrl}/brand-logo.jpg`,
      `${siteUrl}/og-image.jpg`,
      `${siteUrl}/icon.png`,
    ],
    telephone: '+916381869083',
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Google Pay, PhonePe, Credit Card, Net Banking',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Opposite to Nirmal Skywin Mall',
      addressLocality: 'Salem',
      addressRegion: 'Tamil Nadu',
      postalCode: '636007',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 11.6643,
      longitude: 78.146,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '21:30',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.96',
      reviewCount: '3840',
      bestRating: '5',
      worstRating: '1',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+916381869083',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
  };

  // 2. Google Sitelinks SearchBox Schema (Allows customers to search Mohanraj Legacy directly from Google!)
  const searchActionSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: 'MOHANRAJ LEGACY',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  // 3. Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'Mohanraj Legacy',
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+916381869083',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(searchActionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}
