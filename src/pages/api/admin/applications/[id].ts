import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { getAdminSession } from '@modules/admin/auth';

export const prerender = false;

const statusSchema = z.object({
  status: z.enum(['pending', 'approved', 'rejected', 'waitlist']),
});

export const PATCH: APIRoute = async ({ params, request, cookies }) => {
  const session = await getAdminSession(cookies);
  if (!session.authenticated) {
    return new Response(JSON.stringify({ message: 'No autorizado.' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const id = params.id;
  if (!id) {
    return new Response(JSON.stringify({ message: 'ID de postulación requerido.' }), {
      status: 400,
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

  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ message: 'Estado inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
  const supabaseKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase
      .from('applications')
      .update({ status: parsed.data.status })
      .eq('id', id);

    if (error) {
      return new Response(JSON.stringify({ message: 'Error actualizando en Supabase.' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  }

  return new Response(JSON.stringify({ id, status: parsed.data.status }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
