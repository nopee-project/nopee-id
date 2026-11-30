import LoginForm from '../../components/LoginForm';

// Server wrapper so the page keeps its own <title>/robots metadata
// (a 'use client' page cannot export metadata).
export const metadata = {
  title: 'Login Admin',
  description: 'Login admin Nopee.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.nopee.id/login' },
};

export default function LoginPage() {
  return <LoginForm />;
}
