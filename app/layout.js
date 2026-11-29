import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.nopee.id'),
  title: { default: 'Nopee. - Fashion Premium untuk Wanita, Pria & Anak', template: '%s | Nopee' },
  description: 'Nopee menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau.',
  openGraph: { type: 'website', locale: 'id_ID', siteName: 'Nopee', url: 'https://www.nopee.id' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
