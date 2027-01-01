# Nopee.id — SEO-first SSR rebuild

Next.js 14 App Router, server-rendered. WhatsApp ordering only — no cart, checkout or payment.

## Data
Supabase `https://shgwxrvhlpcfmyslixfl.supabase.co` (publishable key in `.env.local` — public key only, already shipped in the live frontend). Live fetch with a verified snapshot fallback in `lib/data.js`, so pages always render server-side.

## Pages
- `/` hero “Fashion Premium”, 3-banner carousel, Produk Terbaru (6 latest), Tentang Nopee, WhatsApp CTA
- `/products` search + category pills (server-side via searchParams), “Menampilkan N dari 9 produk”
- `/product/[slug]` 2-column, image, category, name, price, description, Kategori, Status: Tersedia, “Pesan via WhatsApp”, breadcrumbs, related products (same category). Slug `kebaya-lace-` (trailing hyphen) kept working.
- `/category/[slug]` H1 = category name, “N produk ditemukan”, grid
- `/login` real Supabase Auth email/password sign-in (publishable key only); on success → `/admin`, on failure shows the error. `/admin` is server-guarded — signed-out visitors get HTTP 307 → `/login`. Admin dashboard: "Dashboard Admin Nopee", Settings + Logout, "+ Tambah Produk", "Daftar Produk" table (No | Foto | Nama | Kategori | Harga | Edit/Hapus), search, category filter, sort (Terbaru/Terlama/A-Z/Z-A/price), per-page 10/25/50, product form (Nama, Slug auto-generated but editable, Harga, Kelola Kategori, Category, Deskripsi, Pilih Gambar → Supabase `product-images` bucket, timestamp-prefixed), name/price/category required, delete asks for confirmation, "Kelola Kategori" modal (add + delete), "Social Links" settings modal (Nama/URL/Icon/order/Active/Delete, Save All). 10-minute inactivity auto-logout, like the live admin. Dark theme throughout.
- Dark theme (2026-11-30): matches the live Vite site — body #000, text #fff, Inter + Cormorant Garamond headings, accent gold #D4B08C, cards bg-zinc-900 border-zinc-800, hero is a full-screen banner with dark gradient overlay, gold buttons, WhatsApp button outlined white.

## SEO fixes vs live site
- Per-page `<title>` (product: “`<name> | Nopee`” — fixes the blank-title bug), meta description, canonical `https://www.nopee.id/...`, Open Graph + Twitter cards
- JSON-LD Product schema (name, price IDR, InStock, image, description) on product pages
- H2s on /products, product and category pages
- `sitemap.xml`: /, /products, all 7 category pages, all 9 product pages (incl. baju-fahria-1, missing before)
- `robots.txt`: Allow /, Sitemap: https://www.nopee.id/sitemap.xml
- Footer social links use real settings URLs, never instagram.com/ / facebook.com/ placeholders
- All product/category content is in the raw server HTML — no “Memuat produk...” client-only loading

## Run
```bash
npm install
npm run build
npm run start   # then curl http://localhost:3000/ etc.
```
Do NOT deploy/push — local rebuild only, until the user approves.

## Upgrade bundle (2027-01-01, user-approved)
- Product copy cleaned via reversible code overrides in `lib/data.js` (`cleanDescription`/`productAlt`); live DB rows, names, prices, slugs, categories, images and admin unchanged.
- `/tentang-nopee` brand page (AboutPage JSON-LD), homepage FAQ + FAQPage JSON-LD, descriptive image alt text, footer/header internal links. Sitemap: 19 URLs.
