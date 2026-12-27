# Propuesta 0001 — Diagnóstico, Arquitectura 2027 y Roadmap

- **Estado:** Aprobada (en ejecución)
- **Fecha:** 2026-12-26

## Contexto
Feria Hola Chao (Concepción & Santiago, desde 2009) obtuvo un fondo para realizar su festival en Concepción, incluyendo el desarrollo desde cero de su plataforma web.

## Decisiones Clave
1. **Stack Híbrido JAMstack:** Astro 5 + React 19 (islas) + TypeScript estricto + CSS Modules + Netlify.
2. **Backend de Dominio:** Supabase (Postgres + Auth + RLS) + Cloudinary (media) + Resend (transaccional) para mantener costos fijos mínimos post-fondo.
3. **E-Commerce Desacoplado (Fase 3):** Integración futura con **Shopify Headless (Storefront API)** detrás de la interfaz `CommerceProvider`, delegando el checkout a Shopify para soporte nativo de pasarelas chilenas (Webpay, MercadoPago, Flow) y couriers locales.
4. **Calidad y Accesibilidad desde Día 0:** Vitest + V8 coverage, Playwright + `@axe-core/playwright` (WCAG 2.2 AA) en GitHub Actions.

## Roadmap
- [x] **Fase 0:** Cimientos, tokens de diseño, esquema Supabase y pipeline CI.
- [x] **Fase 1:** MVP Festival Concepción (`/`, `/info`, `/postular`, `/contacto`).
- [x] **Fase 2:** Archivo Histórico 2009–2027 (`/archivo`) y Panel Admin (`/admin`).
- [ ] **Fase 3:** Tienda de diseño local con Shopify Headless.
