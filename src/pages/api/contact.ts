import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { contactSchema } from '@modules/contact/schema';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return new Response(JSON.stringify({ message: 'JSON inválido.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({
        message: 'Revisa los campos del formulario.',
        errors: parsed.error.flatten().fieldErrors,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const { name, email, topic, message } = parsed.data;
  const resendApiKey = import.meta.env.RESEND_API_KEY;
  const fromEmail =
    import.meta.env.RESEND_FROM_EMAIL ?? 'Feria Hola Chao <contactoholachao@gmail.com>';

  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    await resend.emails.send({
      from: fromEmail,
      to: 'contactoholachao@gmail.com',
      replyTo: email,
      subject: `[Contacto · ${topic}] ${name}`,
      text: `Nombre: ${name}\nCorreo: ${email}\nMotivo: ${topic}\n\nMensaje:\n${message}`,
    });
  }

  return new Response(
    JSON.stringify({
      message: '¡Mensaje enviado! Te responderemos a la brevedad.',
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
};
