import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { applicationSchema } from '@modules/applications/schema';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: 'Cuerpo JSON inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = applicationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({
        message: 'Datos de postulación inválidos.',
        errors: parsed.error.flatten().fieldErrors,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const data = parsed.data;
  const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
  const supabaseKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase.from('applications').insert({
      edition_id: data.editionId,
      brand_name: data.brandName,
      contact_name: data.contactName,
      email: data.email,
      city: data.city,
      category: data.category,
      instagram_handle: data.instagramHandle,
      portfolio_url: data.portfolioUrl || null,
      description: data.description,
    });

    if (error) {
      return new Response(
        JSON.stringify({ message: 'Error al guardar la postulación en base de datos.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } },
      );
    }
  }

  const resendApiKey = import.meta.env.RESEND_API_KEY;
  const fromEmail = import.meta.env.RESEND_FROM_EMAIL ?? 'Feria Hola Chao <hola@feriaholachao.cl>';

  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    await resend.emails.send({
      from: fromEmail,
      to: data.email,
      subject: `Recibimos tu postulación — Feria Hola Chao (${data.brandName})`,
      text: `Hola ${data.contactName},\n\nRecibimos la postulación de ${data.brandName} para Feria Hola Chao. Nuestro equipo revisará tu proyecto y te contactaremos pronto.\n\nUn abrazo,\nEquipo Feria Hola Chao`,
    });
  }

  return new Response(
    JSON.stringify({
      message: '¡Postulación recibida con éxito! Te contactaremos por correo.',
    }),
    { status: 201, headers: { 'Content-Type': 'application/json' } },
  );
};
