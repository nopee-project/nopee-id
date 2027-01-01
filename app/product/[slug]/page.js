import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductCard from '../../../components/ProductCard';
import { getProducts, getProductBySlug, getCategories, getSocialLinks, getSettings, formatRp, whatsappOrderUrl, productAlt, SITE_URL } from '../../../lib/data';

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return { title: 'Produk Tidak Ditemukan' };
  const title = `${product.name} | Nopee`;
  const description = (product.description || `${product.name} — ${product.category}, ${formatRp(product.price)}. Tersedia di Nopee.`).slice(0, 160);
  const url = `${SITE_URL}/product/${product.slug}`;
  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', title, description, url, images: [{ url: product.image, alt: productAlt(product) }] },
    twitter: { card: 'summary_large_image', title, description, images: [product.image] },
  };
}

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  const [products, categories, socialLinks, settings] = await Promise.all([getProducts(), getCategories(), getSocialLinks(), getSettings()]);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || product.name,
    image: product.image,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Nopee' },
    offers: { '@type': 'Offer', priceCurrency: 'IDR', price: product.price, availability: 'https://schema.org/InStock', url: `${SITE_URL}/product/${product.slug}` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header categories={categories} />
      <main className="wrap">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Nopee</Link> / <Link href="/products">Produk</Link> / <Link href={`/category/${product.category.toLowerCase().replace(/ /g, '-')}`}>{product.category}</Link> / {product.name}
        </nav>
        <div className="detail">
          <div className="detail-image">
            <Image src={product.image} alt={productAlt(product)} width={800} height={800} priority sizes="(max-width: 640px) 100vw, 50vw" />
          </div>
          <div>
            <Link href="/" className="back-link">← Kembali ke Beranda</Link>
            <p className="detail-cat">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="price-big">{formatRp(product.price)}</p>
            <div style={{ borderTop: '1px solid #27272a', paddingTop: 24 }}>
              <h2>Deskripsi Produk</h2>
              <p className="detail-desc">{product.description?.trim() ? product.description : 'Deskripsi produk belum tersedia.'}</p>
              <div className="detail-rows">
                <div className="detail-row"><span>Brand</span><span>Nopee</span></div>
                <div className="detail-row"><span>Kategori</span><span>{product.category}</span></div>
                <div className="detail-row"><span>Status</span><span className="status-ok">Tersedia</span></div>
              </div>
            </div>
            <a href={whatsappOrderUrl(settings, product)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Pesan via WhatsApp</a>
            <p className="detail-about-link">Produk ini dari <Link href="/tentang-nopee">Nopee</Link> — lihat <Link href="/products">semua produk Nopee</Link>.</p>
          </div>
        </div>
        {related.length > 0 ? (
          <section className="related">
            <h2>Produk Terkait</h2>
            <div className="grid">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </section>
        ) : null}
      </main>
      <div className="mobile-wa">
        <a href={whatsappOrderUrl(settings, product)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">Pesan via WhatsApp</a>
      </div>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
