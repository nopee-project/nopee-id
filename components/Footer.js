export default function Footer({ socialLinks }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-brand">Nopee — Koleksi fashion premium untuk wanita, pria &amp; anak.</p>
        <p className="footer-social">
          {(socialLinks || []).map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a>
          ))}
        </p>
        <p>© 2023 Nopee. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
