import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { ADMIN_COOKIE_NAME, isSupabaseConfigured } from '@modules/admin/auth';
import { loginSchema } from '@modules/admin/schemas';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: 'JSON inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({
        message: 'Credenciales con formato inválido.',
        errors: parsed.error.flatten().fieldErrors,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  if (!isSupabaseConfigured()) {
    return new Response(
      JSON.stringify({ message: 'Modo demo activo. Redirigiendo al panel...' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const supabase = createClient(
    import.meta.env.PUBLIC_SUPABASE_URL,
    import.meta.env.PUBLIC_SUPABASE_ANON_KEY ?? import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
  );

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.session) {
    return new Response(JSON.stringify({ message: 'Correo o contraseña incorrectos.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  cookies.set(ADMIN_COOKIE_NAME, data.session.access_token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
    path: '/',
    maxAge: 60 * 60 * 8,
  });

  return new Response(JSON.stringify({ message: 'Sesión iniciada.' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
