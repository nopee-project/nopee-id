import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductCard from '../../../components/ProductCard';
import { getProducts, getCategories, getSocialLinks, SITE_URL } from '../../../lib/data';

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const categories = await getCategories();
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) return { title: 'Kategori Tidak Ditemukan' };
  return {
    title: category.name,
    description: `Koleksi ${category.name} di Nopee — fashion premium, pesan via WhatsApp.`,
    alternates: { canonical: `${SITE_URL}/category/${category.slug}` },
    openGraph: { title: `${category.name} | Nopee`, description: `Koleksi ${category.name} di Nopee.`, url: `${SITE_URL}/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }) {
  const [products, categories, socialLinks] = await Promise.all([getProducts(), getCategories(), getSocialLinks()]);
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) notFound();
  const filtered = products.filter((p) => p.category === category.name);
  return (
    <>
      <Header categories={categories} />
      <main className="wrap">
        <div className="page-head">
          <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ margin: 0 }}>
            <Link href="/">Nopee</Link> / <Link href="/products">Produk</Link> / {category.name}
          </nav>
          <h1>{category.name}</h1>
          <h2 className="font-luxury">Koleksi {category.name}</h2>
          <p>Koleksi {category.name} dari <Link href="/tentang-nopee">Nopee</Link> — {filtered.length} produk ditemukan</p>
        </div>
        <div className="grid">{filtered.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        {filtered.length === 0 ? <p>Belum ada produk di kategori ini.</p> : null}
        <div style={{ height: 64 }} />
      </main>
      <Footer socialLinks={socialLinks} />
    </>
  );
}
