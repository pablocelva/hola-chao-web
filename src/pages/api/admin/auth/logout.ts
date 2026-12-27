import type { APIRoute } from 'astro';
import { ADMIN_COOKIE_NAME } from '@modules/admin/auth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies }) => {
  cookies.delete(ADMIN_COOKIE_NAME, { path: '/' });
  return new Response(JSON.stringify({ message: 'Sesión cerrada.' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
