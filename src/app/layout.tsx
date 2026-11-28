import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileContactBar } from '@/components/layout/MobileContactBar';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Noman Pickup & Delivery | 1, 2 & 3 Ton Transport Dubai & UAE',
    template: '%s | Noman Pickup & Delivery UAE',
  },
  description: SITE_CONFIG.description,
  keywords: [
    '3 ton pickup Dubai',
    '3 ton pickup truck Dubai',
    '1 ton pickup Dubai',
    '2 ton pickup Dubai',
    'pickup transport Dubai',
    'goods transportation Dubai',
    'moving and shifting Dubai',
    'pickup truck Sharjah',
    '3 ton pickup Ajman',
    'pickup delivery UAE',
    'cargo transportation UAE',
  ],
  authors: [{ name: 'Noman Pickup & Delivery' }],
  creator: 'Noman Pickup & Delivery',
  publisher: 'Noman Pickup & Delivery',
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
    locale: 'en_AE',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: 'Noman Pickup & Delivery | 1, 2 & 3 Ton Pickup Transport UAE',
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: 'Noman Pickup & Delivery - Dubai UAE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noman Pickup & Delivery | 1, 2 & 3 Ton Pickup Transport UAE',
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-brand-orange selection:text-white pb-24 md:pb-0">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
