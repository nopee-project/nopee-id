// Standalone Login Admin page — no header/footer, no auth implemented yet.
// /admin redirects here.
export const metadata = {
  title: 'Login Admin',
  description: 'Login admin Nopee.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.nopee.id/login' },
};

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Login Admin</h1>
        <form method="post" action="/login">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required autoComplete="current-password" />
          <button type="submit">Login</button>
        </form>
      </div>
    </main>
  );
}
