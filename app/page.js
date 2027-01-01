import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import BannerCarousel from '../components/BannerCarousel';
import { getProducts, getCategories, getSocialLinks, getSettings, whatsappOrderUrl, BANNERS, SITE_URL } from '../lib/data';

export const metadata = {
  title: { absolute: 'Nopee - Fashion Premium untuk Wanita, Pria & Anak' },
  description: 'Nopee — koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik. Fashion wanita, pria, anak dan busana muslim — pesan via WhatsApp.',
  alternates: { canonical: SITE_URL + '/' },
  openGraph: { title: 'Nopee - Fashion Premium untuk Wanita, Pria & Anak', description: 'Nopee — koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.', url: SITE_URL + '/', images: [{ url: SITE_URL + BANNERS[0].src, alt: BANNERS[0].alt }] },
  twitter: { card: 'summary_large_image', title: 'Nopee - Fashion Premium untuk Wanita, Pria & Anak', description: 'Nopee — koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.', images: [SITE_URL + BANNERS[0].src] },
};

const FAQ = [
  { q: 'Apa itu Nopee?', a: 'Nopee adalah brand fashion premium Indonesia yang menghadirkan koleksi fashion untuk wanita, pria dan anak. Katalog resminya ada di nopee.id.' },
  { q: 'Produk apa saja yang dijual Nopee?', a: 'Nopee menjual fashion wanita, fashion pria, fashion anak, busana muslim, tas, aksesoris dan baju bocil.' },
  { q: 'Bagaimana cara pesan di Nopee?', a: 'Pilih produk di katalog Nopee, lalu tekan tombol Pesan via WhatsApp untuk menghubungi admin Nopee dan menanyakan ketersediaan produk.' },
  { q: 'Kategori apa saja di Nopee?', a: 'Kategori Nopee meliputi Fashion Wanita, Fashion Pria, Fashion Anak, Busana Muslim, Tas, Aksesoris dan Baju Bocil.' },
];
const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default async function HomePage() {
  const [products, categories, socialLinks, settings] = await Promise.all([getProducts(), getCategories(), getSocialLinks(), getSettings()]);
  const latest = [...products].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 6);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      <Header categories={categories} />
      <main>
        <BannerCarousel banners={BANNERS}>
          <h1>Nopee</h1>
          <p className="hero-tagline">Fashion Premium</p>
          <p>Nopee menghadirkan koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.</p>
          <div className="hero-actions">
            <Link href="/products" className="btn">Lihat Produk</Link>
            <a href={settings.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp</a>
          </div>
        </BannerCarousel>
        <section id="products">
          <div className="wrap">
            <div className="section-head">
              <h2>Produk Terbaru</h2>
              <p>Koleksi terbaru dari katalog Nopee</p>
            </div>
            <div className="grid">
              {latest.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
            <p style={{ textAlign: 'center', marginTop: 40 }}><Link href="/products" className="btn btn-outline">Lihat Semua Produk</Link></p>
          </div>
        </section>
        <section className="about-section">
          <div className="about-inner">
            <h2 className="font-luxury">Tentang Nopee</h2>
            <p>Nopee adalah brand fashion premium Indonesia yang menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau. Pesan mudah via WhatsApp.</p>
            <p><Link href="/tentang-nopee" className="btn btn-outline">Tentang Nopee</Link></p>
          </div>
        </section>
        <section className="faq-section">
          <div className="wrap faq-inner">
            <div className="section-head">
              <h2>Pertanyaan tentang Nopee</h2>
              <p>Seputar brand, produk dan cara pesan di Nopee</p>
            </div>
            {FAQ.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <div className="wrap">
            <div className="cta-box">
              <h2 className="font-luxury">Siap Berbelanja?</h2>
              <p>Hubungi kami melalui WhatsApp untuk pemesanan dan informasi produk terbaru.</p>
              <a href={whatsappOrderUrl(settings)} target="_blank" rel="noopener noreferrer" className="btn">Chat WhatsApp</a>
            </div>
          </div>
        </section>
      </main>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
