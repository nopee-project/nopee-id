import { getProducts, getCategories, SITE_URL } from '../lib/data';

export default async function sitemap() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/tentang-nopee`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...categories.map((c) => ({ url: `${SITE_URL}/category/${c.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 })),
    ...products.map((p) => ({ url: `${SITE_URL}/product/${p.slug}`, lastModified: p.created_at ? new Date(p.created_at) : now, changeFrequency: 'weekly', priority: 0.8 })),
  ];
}
