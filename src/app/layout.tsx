import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { ProductsProvider } from '@/context/ProductsContext';
import StructuredData from '@/components/StructuredData';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mohanraj-legacy.vercel.app').replace(/\/$/, '');

export const viewport: Viewport = {
  themeColor: '#A83223',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MOHANRAJ LEGACY | Bespoke Luxury Lifestyle, Home Décor & Furniture Salem',
    template: '%s | MOHANRAJ LEGACY',
  },
  description:
    'Discover Mohanraj Legacy, Salem\'s premier luxury lifestyle boutique located directly opposite Nirmal Skywin Mall (Salem 636007). Handcrafted bamboo & hardwood furniture, authentic astrology crystal bracelets, sculpted home décor, and luxury gifts. Direct WhatsApp ordering (+91 63818 69083) with 10% OFF code LEGACY10 & nationwide doorstep delivery.',
  keywords: [
    'Mohanraj Legacy',
    'Mohanraj Legacy Salem',
    'Mohanraj Legacy luxury collection',
    'luxury lifestyle store Salem',
    'shop opposite Nirmal Skywin Mall Salem',
    'handcrafted bamboo furniture Salem',
    'buy bamboo furniture online India',
    'astrology crystal bracelets India',
    'handprepared gemstone jewelry Salem',
    'sculptural home decor Tamil Nadu',
    'bespoke luxury furniture Salem 636007',
    'car dashboard decor dragon keychain',
    'luxury gifts Salem Tamil Nadu',
    'direct WhatsApp order store India',
    'Mohanraj Legacy coupon code LEGACY10',
    'handcrafted artisanal bracelets Tamil Nadu',
    'exclusive lifestyle collection Salem',
  ],
  authors: [{ name: 'Mohanraj Legacy', url: siteUrl }],
  creator: 'Mohanraj Legacy',
  publisher: 'Mohanraj Legacy Retail Group',
  applicationName: 'MOHANRAJ LEGACY',
  generator: 'Next.js',
  category: 'ecommerce',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand-icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'MOHANRAJ LEGACY',
    title: 'MOHANRAJ LEGACY — Bespoke Lifestyle & Luxury Collection (Salem)',
    description:
      'Premier luxury lifestyle & bespoke living destination in Salem, Tamil Nadu (Opp. Nirmal Skywin Mall). Handcrafted bamboo furniture, artisanal crystal bracelets, and sculpted décor. Order via WhatsApp with 10% OFF code LEGACY10.',
    images: [
      {
        url: '/brand-logo.jpg',
        width: 1024,
        height: 682,
        alt: 'Mohanraj Legacy Gold Crown Crest & Luxury Collection',
      },
      {
        url: '/icon.png',
        width: 512,
        height: 512,
        alt: 'Mohanraj Legacy Emblem',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MOHANRAJ LEGACY — Bespoke Luxury Lifestyle & Furniture (Salem)',
    description:
      'Artisanal jewelry, bespoke bamboo furniture, and sculpted home décor in Salem (Opp. Nirmal Skywin Mall). Direct WhatsApp orders (+91 63818 69083) with 10% OFF.',
    images: ['/brand-logo.jpg'],
    creator: '@MohanrajLegacy',
  },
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
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Salem',
    'geo.position': '11.6643;78.1460',
    'ICBM': '11.6643, 78.1460',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'google252c430f26167adc',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="google252c430f26167adc" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <StructuredData />
      </head>
      <body className="bg-background text-on-surface antialiased min-h-screen">
        <ProductsProvider>
          <CartProvider>{children}</CartProvider>
        </ProductsProvider>
      </body>
    </html>
  );
}
