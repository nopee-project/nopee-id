import Link from 'next/link';

export default function Header({ categories }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo" aria-label="Nopee — Beranda"><img src="/n-logo.jpg" alt="Logo Nopee - fashion premium" className="logo-img" /></Link>
        <nav aria-label="Navigasi utama">
          <Link href="/">Home</Link>
          <span className="dropdown">
            <Link href="/products">Products ▾</Link>
            <span className="dropdown-menu">
              {(categories || []).map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}`}>{c.name}</Link>
              ))}
            </span>
          </span>
          <Link href="/tentang-nopee">Tentang</Link>
          <a href="https://wa.me/6287887978989" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}
