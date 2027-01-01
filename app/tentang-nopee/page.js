import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { getCategories, getSocialLinks, getSettings, whatsappOrderUrl, BANNERS, SITE_URL } from '../../lib/data';

export const metadata = {
  title: 'Tentang Nopee',
  description: 'Tentang Nopee — brand fashion premium Indonesia untuk wanita, pria dan anak. Lihat koleksi Nopee di nopee.id dan pesan mudah via WhatsApp.',
  alternates: { canonical: SITE_URL + '/tentang-nopee' },
  openGraph: {
    title: 'Tentang Nopee | Nopee',
    description: 'Nopee adalah brand fashion premium Indonesia untuk wanita, pria dan anak. Pesan mudah via WhatsApp.',
    url: SITE_URL + '/tentang-nopee',
    images: [{ url: SITE_URL + BANNERS[0].src, alt: BANNERS[0].alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tentang Nopee | Nopee',
    description: 'Nopee adalah brand fashion premium Indonesia untuk wanita, pria dan anak. Pesan mudah via WhatsApp.',
    images: [SITE_URL + BANNERS[0].src],
  },
};

const ABOUT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'Tentang Nopee',
  url: SITE_URL + '/tentang-nopee',
  about: { '@type': 'Organization', name: 'Nopee', alternateName: 'Nopee.id', url: SITE_URL },
  isPartOf: { '@type': 'WebSite', name: 'Nopee', url: SITE_URL },
};

export default async function TentangNopeePage() {
  const [categories, socialLinks, settings] = await Promise.all([getCategories(), getSocialLinks(), getSettings()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_JSON_LD) }} />
      <Header categories={categories} />
      <main className="about-page">
        <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ margin: '0 0 24px', textAlign: 'center' }}>
          <Link href="/">Nopee</Link> / Tentang Nopee
        </nav>
        <h1>Tentang Nopee</h1>
        <p>Nopee adalah brand fashion premium Indonesia yang menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau.</p>
        <p>Di katalog resmi Nopee di nopee.id, kamu bisa melihat koleksi terbaru Nopee, memilih kategori yang kamu cari, lalu pesan mudah via WhatsApp. Setiap halaman produk Nopee menampilkan nama produk, kategori dan harga, dengan tombol Pesan via WhatsApp untuk menghubungi admin Nopee.</p>
        <h2>Koleksi Nopee</h2>
        <p>Koleksi Nopee meliputi fashion wanita, fashion pria, fashion anak, busana muslim, tas, aksesoris dan baju bocil. Jelajahi kategori Nopee di bawah ini, atau lihat semua produk Nopee dalam satu katalog.</p>
        <div className="pills" aria-label="Kategori Nopee">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="pill">{c.name}</Link>
          ))}
        </div>
        <h2>Cara Pesan di Nopee</h2>
        <p>Pilih produk Nopee yang kamu suka, tekan tombol Pesan via WhatsApp di halaman produk, lalu tanyakan ketersediaan produk ke admin Nopee. Kamu juga bisa mengikuti Nopee di media sosial untuk melihat koleksi dan informasi terbaru dari Nopee.</p>
        <p className="footer-social" style={{ justifyContent: 'flex-start' }}>
          {socialLinks.map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">{l.name} Nopee</a>
          ))}
        </p>
        <div className="about-actions">
          <Link href="/products" className="btn">Lihat Semua Produk Nopee</Link>
          <a href={whatsappOrderUrl(settings)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Chat WhatsApp Nopee</a>
        </div>
      </main>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
