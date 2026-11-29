# Nopee.id — SEO-first SSR rebuild

Next.js 14 App Router, server-rendered. WhatsApp ordering only — no cart, checkout or payment.

## Data
Supabase `https://shgwxrvhlpcfmyslixfl.supabase.co` (publishable key in `.env.local` — public key only, already shipped in the live frontend). Live fetch with a verified snapshot fallback in `lib/data.js`, so pages always render server-side.

## Pages
- `/` hero “Fashion Premium”, 3-banner carousel, Produk Terbaru (6 latest), Tentang Nopee, WhatsApp CTA
- `/products` search + category pills (server-side via searchParams), “Menampilkan N dari 9 produk”
- `/product/[slug]` 2-column, image, category, name, price, description, Kategori, Status: Tersedia, “Pesan via WhatsApp”, breadcrumbs, related products (same category). Slug `kebaya-lace-` (trailing hyphen) kept working.
- `/category/[slug]` H1 = category name, “N produk ditemukan”, grid
- `/login` standalone Login Admin (Email + Password + Login, no auth yet); `/admin` → `/login` via a config-level redirect (307 + Location, verified)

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
