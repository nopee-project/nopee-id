export default function Footer({ socialLinks }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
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
