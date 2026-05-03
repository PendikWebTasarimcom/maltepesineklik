import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://maltepesineklik.com.tr';
const SITE_NAME = 'Maltepe Sineklik';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#83bd81',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sineklik Maltepe: Plise, Jaluzi & Düet Perde Hızlı',
    template: '%s | Maltepe Sineklik',
  },
  description:
    'Maltepe sineklik, plise, jaluzi, düet perde çözümleri. Demonte teslimat, montaj dahil. Ücretsiz keşif için hemen teklif alın!',
  keywords: [
    'maltepe sineklik',
    'sineklik maltepe',
    'plise sineklik maltepe',
    'plise perde maltepe',
    'jaluzi perde maltepe',
    'düet perde',
    'honeycomb perde',
    'zip perde',
    'maltepe sineklik fiyat',
    'sineklik montaj maltepe',
  ],
  authors: [{ name: 'Maltepe Sineklik', url: 'https://maltepesineklik.com.tr' }],
  creator: 'Maltepe Sineklik',
  publisher: 'Maltepe Sineklik',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Sineklik Maltepe: Plise, Jaluzi & Düet Perde Hızlı',
    description:
      'Maltepe sineklik, plise, jaluzi, düet perde çözümleri. Demonte teslimat, montaj dahil. Ücretsiz keşif için hemen teklif alın!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Maltepe Sineklik',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@maltepesineklik',
    creator: '@maltepesineklik',
    title: 'Sineklik Maltepe: Plise, Jaluzi & Düet Perde Hızlı',
    description:
      'Maltepe\'nin her köşesine plise sineklik, perde ve jaluzi çözümleri. Demonte teslimat, montaj dahil.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      'tr-TR': SITE_URL,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
  category: 'home improvement',
};

const schemaOrg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Maltepe Sineklik',
      description:
        'Maltepe ve çevre ilçelere plise sineklik, plise perde, jaluzi perde, düet perde, honeycomb perde ve zip perde ürünleri, adrese demonte teslim ve montaj hizmeti sunar.',
      url: SITE_URL,
      telephone: '+905403363873',
      email: 'info@fenetresystems.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
        addressLocality: 'Gebze',
        addressRegion: 'Kocaeli',
        addressCountry: 'TR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 40.7987,
        longitude: 29.4307,
      },
      areaServed: [
        { '@type': 'City', name: 'Maltepe' },
        { '@type': 'City', name: 'Kartal' },
        { '@type': 'City', name: 'Pendik' },
        { '@type': 'City', name: 'Kadıköy' },
        { '@type': 'City', name: 'Ataşehir' },
      ],
      priceRange: '₺₺',
      currenciesAccepted: 'TRY',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '09:00',
          closes: '15:00',
        },
      ],
      sameAs: [
        'https://www.facebook.com/FenetreSystems/',
        'https://www.instagram.com/fenetresystems/',
        'https://x.com/FenetreSystems',
        'https://www.linkedin.com/company/fenetresystems/',
        'https://tr.pinterest.com/fenetresystems/',
        'https://www.youtube.com/@FenetreSystems',
      ],
      brand: {
        '@type': 'Brand',
        name: 'Maltepe Sineklik',
        url: 'https://maltepesineklik.com.tr',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Sineklik & Perde Ürünleri',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Sineklik' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Plise Sineklik' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Plise Perde' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Jaluzi Perde' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Düet Perde' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Honeycomb Perde' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Zip Perde' } },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'tr-TR',
      publisher: { '@id': `${SITE_URL}/#localbusiness` },
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Maltepe Sineklik',
          item: SITE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Maltepe\'de sineklik montajı ne kadar sürer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Standart bir daire için sineklik montajı ortalama 2-4 saat içinde tamamlanır. Kapı ve pencere adedine, ürün türüne ve kat planına göre süre değişebilir.',
          },
        },
        {
          '@type': 'Question',
          name: 'Plise sineklik ile sabit sineklik arasındaki fark nedir?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Plise sineklik, akordeon katlanma mekanizmasıyla açılıp kapanır; kullanılmadığında görünmez hale gelir. Sabit sineklik ise çerçeveye kalıcı olarak takılır ve daha ekonomik bir çözümdür.',
          },
        },
        {
          '@type': 'Question',
          name: 'Maltepe\'de adrese teslim yapıyor musunuz?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Evet. Tüm ürünler Maltepe\'nin her mahallesine demonte hâlde teslim edilir; montaj ekibimiz aynı gün kurulum yapar.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body className="mobile-bar-clearance">{children}</body>
    </html>
  );
}
