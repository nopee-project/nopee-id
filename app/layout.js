import './globals.css';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const luxury = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-luxury', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://www.nopee.id'),
  title: { default: 'Nopee. - Fashion Premium untuk Wanita, Pria & Anak', template: '%s | Nopee' },
  description: 'Nopee menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Nopee', url: 'https://www.nopee.id' },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.png', shortcut: '/favicon.ico', apple: '/icon.png' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${luxury.variable}`}>{children}</body>
    </html>
  );
}
