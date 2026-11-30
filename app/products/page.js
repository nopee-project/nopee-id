import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { getProducts, getCategories, getSocialLinks, SITE_URL } from '../../lib/data';

export const metadata = {
  title: 'Semua Produk',
  description: 'Jelajahi seluruh koleksi fashion Nopee — fashion wanita, pria, anak, busana muslim, tas dan aksesoris. Pesan via WhatsApp.',
  alternates: { canonical: SITE_URL + '/products' },
  openGraph: { title: 'Semua Produk | Nopee', description: 'Jelajahi seluruh koleksi fashion Nopee.', url: SITE_URL + '/products' },
};

export default async function ProductsPage({ searchParams }) {
  const q = (searchParams?.q || '').trim().toLowerCase();
  const cat = searchParams?.category || '';
  const [products, categories, socialLinks] = await Promise.all([getProducts(), getCategories(), getSocialLinks()]);
  const filtered = products.filter((p) => {
    if (cat && p.category !== categories.find((c) => c.slug === cat)?.name && p.category.toLowerCase().replace(/ /g, '-') !== cat) return false;
    if (q && !`${p.name} ${p.category} ${p.description || ''}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return (
    <>
      <Header categories={categories} />
      <main className="wrap">
        <div className="page-head">
          <h1>Semua Produk</h1>
          <p>Jelajahi seluruh koleksi fashion Nopee</p>
        </div>
        <form className="search-form" action="/products" method="get" role="search">
          <input type="search" name="q" placeholder="Cari produk..." defaultValue={searchParams?.q || ''} aria-label="Cari produk" />
          {cat ? <input type="hidden" name="category" value={cat} /> : null}
          <button type="submit" className="btn">Cari</button>
        </form>
        <h2 className="font-luxury" style={{ textAlign: 'center' }}>Kategori Produk</h2>
        <div className="pills" aria-label="Filter kategori">
          <Link href="/products" className={'pill' + (!cat ? ' active' : '')}>Semua</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className={'pill' + (cat === c.slug ? ' active' : '')}>{c.name}</Link>
          ))}
        </div>
        <p className="count-line">Menampilkan {filtered.length} dari {products.length} produk</p>
        <div className="grid">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        {filtered.length === 0 ? <p>Tidak ada produk yang cocok. <Link href="/products">Lihat semua produk</Link></p> : null}
        <div style={{ height: 64 }} />
      </main>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
