import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import BannerCarousel from '../components/BannerCarousel';
import { getProducts, getCategories, getSocialLinks, getSettings, whatsappOrderUrl, BANNERS, SITE_URL } from '../lib/data';

export const metadata = {
  title: { absolute: 'Nopee. - Fashion Premium untuk Wanita, Pria & Anak' },
  description: 'Koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik. Fashion wanita, pria, anak dan busana muslim — pesan via WhatsApp.',
  alternates: { canonical: SITE_URL + '/' },
  openGraph: { title: 'Nopee. - Fashion Premium untuk Wanita, Pria & Anak', description: 'Koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.', url: SITE_URL + '/', images: [{ url: BANNERS[0].src, alt: 'Banner 1' }] },
  twitter: { card: 'summary_large_image', title: 'Nopee. - Fashion Premium untuk Wanita, Pria & Anak', description: 'Koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.', images: [BANNERS[0].src] },
};

export default async function HomePage() {
  const [products, categories, socialLinks, settings] = await Promise.all([getProducts(), getCategories(), getSocialLinks(), getSettings()]);
  const latest = [...products].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 6);
  return (
    <>
      <Header categories={categories} />
      <main className="wrap">
        <section className="hero" id="products">
          <h1>Fashion Premium</h1>
          <p>Koleksi fashion premium untuk seluruh keluarga dengan desain elegan dan kualitas terbaik.</p>
          <Link href="/products" className="btn">Lihat Produk</Link>
          <a href={settings.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-wa">WhatsApp</a>
        </section>
        <BannerCarousel banners={BANNERS} />
        <section>
          <h2>Produk Terbaru</h2>
          <p>Koleksi terbaru dari katalog Nopee</p>
          <div className="grid">
            {latest.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <p style={{ marginTop: 20 }}><Link href="/products" className="btn">Lihat Semua Produk</Link></p>
        </section>
        <section>
          <h2>Tentang Nopee</h2>
          <p>Nopee menghadirkan koleksi fashion berkualitas untuk wanita, pria dan anak dengan desain modern, material nyaman dan harga terjangkau.</p>
        </section>
        <section>
          <h2>Siap Berbelanja?</h2>
          <p>Hubungi kami melalui WhatsApp untuk pemesanan dan informasi produk terbaru.</p>
          <a href={whatsappOrderUrl(settings)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Chat WhatsApp</a>
        </section>
      </main>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
