import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { getAdminSession, isSupabaseConfigured } from '@modules/admin/auth';
import { editionSchema } from '@modules/admin/schemas';

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  const session = await getAdminSession(cookies);
  if (!session.authenticated) {
    return new Response(JSON.stringify({ message: 'No autorizado.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: 'JSON inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = editionSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({
        message: 'Datos de edición inválidos.',
        errors: parsed.error.flatten().fieldErrors,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const d = parsed.data;
  if (isSupabaseConfigured()) {
    const supabase = createClient(
      import.meta.env.PUBLIC_SUPABASE_URL,
      import.meta.env.SUPABASE_SERVICE_ROLE_KEY,
    );
    const { data, error } = await supabase
      .from('editions')
      .insert({
        slug: d.slug,
        title: d.title,
        city: d.city,
        venue: d.venue,
        starts_at: d.startsAt,
        ends_at: d.endsAt,
        is_current: d.isCurrent,
        applications_open: d.applicationsOpen,
        summary: d.summary || null,
      })
      .select()
      .single();

    if (error) {
      return new Response(JSON.stringify({ message: 'Error creando edición en Supabase.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(data), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(
    JSON.stringify({
      id: `demo-ed-${Date.now()}`,
      slug: d.slug,
      title: d.title,
      city: d.city,
      venue: d.venue,
      is_current: d.isCurrent,
      applications_open: d.applicationsOpen,
    }),
    { status: 201, headers: { 'Content-Type': 'application/json' } },
  );
};
