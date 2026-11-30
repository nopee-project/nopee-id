'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../lib/supabase-client';

// Real Supabase Auth email/password sign-in (publishable key only).
// On success redirects to /admin; on failure shows the error.
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.replace('/admin');
    });
  }, [router]);

  async function login(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    router.replace('/admin');
    router.refresh();
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Login Admin</h1>
        {error ? <p className="login-error">{error}</p> : null}
        <form onSubmit={login}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="Email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="submit" disabled={busy}>{busy ? 'Memproses...' : 'Login'}</button>
        </form>
      </div>
    </main>
  );
}
