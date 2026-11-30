import { redirect } from 'next/navigation';
import { createServerSupabase } from '../../lib/supabase-server';
import AdminDashboard from '../../components/AdminDashboard';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dashboard Admin Nopee',
  description: 'Dashboard admin Nopee.',
  robots: { index: false, follow: false },
};

// Server-guarded: signed-out visitors are redirected to /login (HTTP 307)
// before any admin HTML is rendered.
export default async function AdminPage() {
  const supabase = createServerSupabase();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');
  return <AdminDashboard />;
}
