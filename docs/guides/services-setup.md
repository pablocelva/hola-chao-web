# Guía de Conexión a Servicios Externos

Copia `.env.example` a `.env` en la raíz del proyecto y completa las variables según el servicio que quieras activar.

## 1. Supabase (Base de datos + Auth + RLS)
1. Crea un proyecto en Supabase.
2. Ejecuta la migración inicial ubicada en `supabase/migrations/0001_initial_schema.sql` desde el SQL Editor o Supabase CLI.
3. Configura en `.env`:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (solo servidor/SSR, nunca exponer al cliente)

## 2. Cloudinary (Imágenes de Archivo y Expositores)
1. Crea una cuenta en Cloudinary y obtén tu `cloud_name`.
2. Configura en `.env`:
   - `PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. El dominio `res.cloudinary.com` ya está autorizado en `astro.config.mjs`.

## 3. Resend (Correos Transaccionales)
1. Verifica el dominio de Feria Hola Chao en Resend.
2. Configura en `.env`:
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
3. Al recibir una postulación en `POST /api/applications`, Resend enviará automáticamente el correo de confirmación.

## 4. Netlify (Despliegue)
- Configurado mediante `netlify.toml` (`pnpm build`, directorio `dist`, Node 24).
- Agrega las mismas variables de entorno en **Netlify → Site configuration → Environment variables**.

## 5. Shopify Headless (Fase 3 — Opcional)
- Cuando la tienda esté lista para operar, configura `SHOPIFY_STORE_DOMAIN` y `SHOPIFY_STOREFRONT_ACCESS_TOKEN` e implementa el adaptador sobre `CommerceProvider` (`src/modules/commerce/types.ts`).
