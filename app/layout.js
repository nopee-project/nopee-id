import './globals.css';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const luxury = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-luxury', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://www.nopee.id'),
  title: { default: 'Nopee - Fashion Premium untuk Wanita, Pria & Anak', template: '%s | Nopee' },
  description: 'Nopee menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Nopee', url: 'https://www.nopee.id' },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.png', shortcut: '/favicon.ico', apple: '/icon.png' },
  robots: { index: true, follow: true },
};

// Brand entity, served on every page so Google associates the "Nopee"
// name with this fashion store on all pages, not just the homepage.
const ORG_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Nopee',
      alternateName: 'Nopee.id',
      url: 'https://www.nopee.id',
      logo: 'https://www.nopee.id/n-logo.jpg',
      sameAs: [
        'https://instagram.com/nopee.id',
        'https://www.facebook.com/nopee.id.2025/',
        'https://tiktok.com/@nopee',
        'https://shopee.com/@nopeeeeid',
        'https://youtube.com/@nopeeeeid',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Nopee',
      alternateName: 'Nopee.id',
      url: 'https://www.nopee.id',
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${luxury.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
        {children}
      </body>
    </html>
  );
}
