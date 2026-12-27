import type { AstroCookies } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const ADMIN_COOKIE_NAME = 'hc_admin_token';

export function isSupabaseConfigured(): boolean {
  return Boolean(import.meta.env.PUBLIC_SUPABASE_URL && import.meta.env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function getAdminSession(
  cookies: AstroCookies,
): Promise<{ authenticated: boolean; email?: string; demoMode: boolean }> {
  if (!isSupabaseConfigured()) {
    return { authenticated: true, email: 'demo@feriaholachao.cl', demoMode: true };
  }

  const token = cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return { authenticated: false, demoMode: false };
  }

  const supabase = createClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
  );

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) {
    return { authenticated: false, demoMode: false };
  }

  return {
    authenticated: true,
    email: data.user.email ?? 'admin@feriaholachao.cl',
    demoMode: false,
  };
}
