// Browser Supabase client (publishable key only, never a service-role key).
// Session is stored in cookies (via @supabase/ssr) so the /admin server
// page can verify sign-in and redirect to /login when signed out.
import { createBrowserClient } from '@supabase/ssr';
import { SUPABASE_URL, SUPABASE_KEY } from './data';

export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
}
