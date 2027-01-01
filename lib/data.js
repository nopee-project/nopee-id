// Server-side Supabase data access (REST, no JS SDK needed).
// Live data first; exact verified fallback if the fetch fails, so pages
// always render server-side (never "Memuat produk...").
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nopee.id';
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://shgwxrvhlpcfmyslixfl.supabase.co';
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_vkiR3-9_Ze3wCv7Vro9gow_wII_raaL';
export const FALLBACK_PRODUCTS = [
  { id: '980ebe0e-336f-4459-b298-c8287918ae42', created_at: '2026-06-20T16:17:54.959156+00:00', name: 'Denim Heart Shirt', price: 189000, category: 'Fashion Wanita', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/denim-heart.jpg', description: 'Kemeja denim premium wanita', slug: 'denim-heart-shirt' },
  { id: 'f3c13cf8-8a4b-4ebe-b132-969cc27d32a8', created_at: '2026-06-20T17:25:40.187897+00:00', name: 'Dress Anak Premium', price: 149000, category: 'Fashion Anak', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/dress-anak.jpg', description: null, slug: 'dress-anak-premium' },
  { id: '593ab785-fca4-4d17-bc6f-d276db8f56ab', created_at: '2026-06-21T09:17:12.239627+00:00', name: 'Kebaya Lace', price: 457563, category: 'Fashion Wanita', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782035009992-kebaya-lace.jpg', description: 'Kebaya lace premium wanita dengan detail renda yang elegan.', slug: 'kebaya-lace-' },
  { id: '1213eea3-6a22-4ef4-9a9f-950e8ecce342', created_at: '2026-06-25T07:29:09.841517+00:00', name: 'Set Jojon Anak', price: 1200000, category: 'Fashion Anak', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782372548959-set-vest.jpg', description: 'Set Jojon untuk anak', slug: 'set-jojon-anak' },
  { id: '667733c3-fb19-4787-b542-572293083cc9', created_at: '2026-06-25T07:33:08.880623+00:00', name: 'Set Junus Panjang', price: 230000, category: 'Fashion Anak', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782372787685-dress-anak.jpg', description: 'Set Junus Anak', slug: 'set-junus-panjang' },
  { id: '3ad00f9e-2abe-4681-835f-672475b95ab2', created_at: '2026-06-25T07:33:50.565785+00:00', name: 'Set produk test', price: 34000, category: 'Busana Muslim', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782372829392-set-vest.jpg', description: '', slug: 'set-produk-test' },
  { id: '1e98f823-aacf-47da-aa83-b39400ec5c16', created_at: '2026-06-25T07:40:18.763295+00:00', name: 'junam asih krutuk', price: 340000, category: 'Fashion Pria', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782373217207-denim-set.jpg', description: 'pakaian buat test aja', slug: 'junam-asih-krutuk' },
  { id: 'c249d8bc-93d3-4901-91f5-f5fd0245c50b', created_at: '2026-06-25T08:01:06.299759+00:00', name: 'tes produk 1', price: 129000, category: 'Busana Muslim', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1782374465110-denim-set.jpg', description: 'tes produk 1', slug: 'tes-produk-1' },
  { id: '31b7c22b-0442-4890-aeb5-0fa8b477f67d', created_at: '2026-07-07T03:35:10.436818+00:00', name: 'Baju Fahria 1', price: 120000, category: 'Baju Bocil', image: 'https://shgwxrvhlpcfmyslixfl.supabase.co/storage/v1/object/public/product-images/1783395309129-ceo.jpeg', description: 'Baji Bocil warna putih', slug: 'baju-fahria-1' },
];

export const FALLBACK_CATEGORIES = [
  { id: 1, name: 'Fashion Wanita', slug: 'fashion-wanita', created_at: '2026-06-24T04:37:45.918593+00:00' },
  { id: 2, name: 'Fashion Pria', slug: 'fashion-pria', created_at: '2026-06-24T04:37:56.712492+00:00' },
  { id: 3, name: 'Fashion Anak', slug: 'fashion-anak', created_at: '2026-06-24T04:38:12.977134+00:00' },
  { id: 4, name: 'Busana Muslim', slug: 'busana-muslim', created_at: '2026-06-24T04:38:20.96178+00:00' },
  { id: 9, name: 'Tas', slug: 'tas', created_at: '2026-06-26T09:50:28.804192+00:00' },
  { id: 10, name: 'Aksesoris', slug: 'aksesoris', created_at: '2026-06-26T09:50:54.567588+00:00' },
  { id: 12, name: 'Baju Bocil', slug: 'baju-bocil', created_at: '2026-07-07T03:34:37.430162+00:00' },
];

export const FALLBACK_SETTINGS = {
  id: 2,
  whatsapp: 'https://wa.me/6287887978989',
  instagram: 'https://instagram.com/nopee.id',
  facebook: 'https://www.facebook.com/nopee.id.2025/',
  tiktok: 'https://tiktok.com/@nopee',
};

// social_links rows in the DB hold placeholder URLs for IG/FB/TikTok
// (instagram.com/, facebook.com/, tiktok.com/@). The real URLs live in
// settings — footer must use those, never the placeholders.
export const FALLBACK_SOCIAL_LINKS = [
  { id: 1, name: 'WhatsApp', url: 'https://wa.me/6287887978989', icon: 'whatsapp', sort_order: 1, is_active: true },
  { id: 2, name: 'Instagram', url: 'https://instagram.com/nopee.id', icon: 'instagram', sort_order: 2, is_active: true },
  { id: 3, name: 'Facebook', url: 'https://www.facebook.com/nopee.id.2025/', icon: 'facebook', sort_order: 3, is_active: true },
  { id: 4, name: 'TikTok', url: 'https://tiktok.com/@nopee', icon: 'tiktok', sort_order: 4, is_active: true },
  { id: 5, name: 'Youtube', url: 'https://youtube.com/@nopeeeeid', icon: 'youtube', sort_order: 5, is_active: false },
  { id: 6, name: 'Shopee', url: 'https://shopee.com/@nopeeeeid', icon: 'shopee', sort_order: 6, is_active: true },
];

export const BANNERS = [
  { src: '/banners/banner-1.jpg', alt: 'Koleksi fashion premium Nopee untuk wanita, pria dan anak' },
  { src: '/banners/banner-2.jpg', alt: 'Busana pilihan Nopee dengan desain elegan' },
  { src: '/banners/banner-3.jpg', alt: 'Katalog fashion Nopee, pesan mudah via WhatsApp' },
];

// Reversible code-level product copy (approved 2027-01-01). The live DB
// still holds test/dev descriptions; these overrides clean what visitors
// and Google see without changing DB rows, names, prices, slugs,
// categories, images, or admin behavior. Copy uses only name/category/
// price already in the data — no invented material or size claims.
const DESCRIPTION_OVERRIDES = {
  'denim-heart-shirt': 'Denim Heart Shirt dari Nopee adalah pilihan fashion wanita dengan tampilan denim yang kasual dan mudah dipadukan untuk aktivitas sehari-hari.',
  'dress-anak-premium': 'Dress Anak Premium dari Nopee adalah pilihan fashion anak untuk tampilan yang rapi dan manis di berbagai kesempatan.',
  'kebaya-lace-': 'Kebaya Lace dari Nopee adalah pilihan fashion wanita dengan detail lace yang memberi kesan elegan untuk acara istimewa maupun tampilan formal.',
  'set-jojon-anak': 'Set Jojon Anak dari Nopee adalah setelan fashion anak yang praktis dipilih untuk tampilan rapi sehari-hari.',
  'set-junus-panjang': 'Set Junus Panjang dari Nopee adalah setelan fashion anak dengan model panjang yang rapi untuk berbagai aktivitas.',
  'set-produk-test': 'Set Vest Kulot Tali Pita dari Nopee adalah setelan busana muslim dengan vest bertali pita, atasan lengan panjang putih, dan celana kulot senada untuk tampilan yang sopan dan rapi.',
  'junam-asih-krutuk': 'Pilihan fashion pria dari Nopee untuk tampilan kasual yang rapi dan mudah dipadukan dengan koleksi lainnya.',
  'tes-produk-1': 'Set Kemeja Biru Garis Putih dari Nopee adalah setelan busana muslim dengan kemeja biru tua lengan panjang bergaris putih dan celana panjang senada untuk tampilan yang sopan dan rapi.',
  'baju-fahria-1': 'Baju Fahria 1 dari Nopee adalah pilihan baju anak warna putih dengan tampilan bersih dan mudah dipadukan.',
};
// Reversible display-name overrides (approved 2027-01-01) for products
// whose DB names were test labels. Slugs/URLs, DB rows and admin keep
// the original names; only the public site shows these. Names describe
// what is visible in each product photo — no material/size claims.
const NAME_OVERRIDES = {
  'set-produk-test': 'Set Vest Kulot Tali Pita',
  'tes-produk-1': 'Set Kemeja Biru Garis Putih',
};
export function displayName(product) {
  return NAME_OVERRIDES[product?.slug] || String(product?.name || '').trim();
}
const TEST_COPY = /(test|tes produk|percobaan|sticky|deskripsi produk belum)/i;
export function cleanDescription(product) {
  const override = DESCRIPTION_OVERRIDES[product?.slug];
  const base = override || (product?.description && !TEST_COPY.test(product.description)
    ? String(product.description).trim()
    : `${displayName(product) || 'Produk ini'} adalah pilihan ${String(product?.category || 'fashion').toLowerCase()} dari Nopee.`);
  const withBrand = /nopee/i.test(base) ? base : `${base} Tersedia di Nopee.`;
  return `${withBrand} Harga ${formatRp(product?.price)} — pesan mudah via WhatsApp Nopee.`;
}
export function productAlt(product) {
  return `Nopee ${displayName(product) || 'produk fashion'} - ${product?.category || 'Fashion Premium'}`;
}
function withCleanCopy(rows) {
  return rows.map((p) => ({ ...p, name: displayName(p), description: cleanDescription(p) }));
}

async function supabaseFetch(table, query) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`${table} HTTP ${res.status}`);
  return res.json();
}

export async function getProducts() {
  try {
    const rows = await supabaseFetch('products', 'select=*&order=created_at.desc');
    if (Array.isArray(rows) && rows.length) return withCleanCopy(rows);
  } catch { /* fall through to verified snapshot */ }
  return withCleanCopy(FALLBACK_PRODUCTS);
}

export async function getProductBySlug(slug) {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function getCategories() {
  try {
    const rows = await supabaseFetch('categories', 'select=*&order=id.asc');
    if (Array.isArray(rows) && rows.length) return rows;
  } catch { /* fall through */ }
  return FALLBACK_CATEGORIES;
}

export async function getSettings() {
  try {
    const rows = await supabaseFetch('settings', 'select=*');
    if (Array.isArray(rows) && rows.length) return rows[0];
  } catch { /* fall through */ }
  return FALLBACK_SETTINGS;
}

// Returns active social links with real URLs: settings override the
// placeholder URLs stored in social_links for Instagram/Facebook/TikTok.
export async function getSocialLinks() {
  const settings = await getSettings();
  let rows;
  try {
    rows = await supabaseFetch('social_links', 'select=*&order=sort_order.asc');
    if (!Array.isArray(rows) || !rows.length) rows = FALLBACK_SOCIAL_LINKS;
  } catch { rows = FALLBACK_SOCIAL_LINKS; }
  const overrides = { Instagram: settings.instagram, Facebook: settings.facebook, TikTok: settings.tiktok, WhatsApp: settings.whatsapp };
  return rows
    .filter((l) => l.is_active)
    .map((l) => ({ ...l, url: overrides[l.name] || l.url }))
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
}

export function createSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatRp(n) {
  return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
}

export function whatsappOrderUrl(settings, product) {
  const base = settings?.whatsapp || FALLBACK_SETTINGS.whatsapp;
  const text = product
    ? `Halo Nopee, saya mau pesan ${product.name} (${formatRp(product.price)}). Apakah masih tersedia?`
    : 'Halo Nopee, saya mau bertanya tentang koleksi terbaru.';
  return `${base}?text=${encodeURIComponent(text)}`;
}
