import Link from 'next/link';

export default function Footer({ socialLinks }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-nav">
          <Link href="/tentang-nopee">Tentang Nopee</Link>
          <Link href="/products">Semua Produk</Link>
          <Link href="/">Beranda Nopee</Link>
        </p>
        <p className="footer-social">
          {(socialLinks || []).map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a>
          ))}
        </p>
        <p className="copyright">© 2023 Nopee. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
