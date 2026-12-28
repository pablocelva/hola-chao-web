# Feria Hola Chao — Plataforma Web

![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111111)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-000000?style=flat-square&logo=cssmodules&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20RLS-3ECF8E?style=flat-square&logo=supabase&logoColor=111111)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=111111)
![Vitest](https://img.shields.io/badge/Tests-Vitest%20%2B%20V8-6E9F18?style=flat-square&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/E2E-Playwright%20%2B%20axe--core-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/A11y-WCAG%202.2%20AA-111111?style=flat-square)

Sitio web oficial y plataforma digital de **Feria Hola Chao**, encuentro independiente de dibujo, diseño, manufactura local y música en vivo activo desde **2009** en **Concepción y Santiago, Chile**.

Desarrollado desde cero con arquitectura **JAMstack / Híbrida (Astro Islands + SSR bajo demanda)**, priorizando rendimiento (Core Web Vitals), accesibilidad (**WCAG 2.2 AA**), mantenibilidad y sostenibilidad operativa a largo plazo.

---

## Estructura del Proyecto

```text
src/
├── modules/             # Dominios de negocio autocontenidos
│   ├── editions/        # Edición actual y metadatos del festival
│   ├── applications/    # Validación Zod + Formulario React de postulación
│   ├── archive/         # Archivo histórico 2009–2027 y filtros puros
│   ├── admin/           # Backoffice de gestión de postulaciones
│   └── commerce/        # Contrato CommerceProvider (Adapter Pattern para Fase 3)
├── shared/              # Infraestructura compartida (layouts, tokens CSS, UI base)
└── pages/               # Enrutamiento Astro + endpoints SSR (/api)
docs/
├── guides/              # Guías de arquitectura, servicios y contratos API
└── proposals/           # Propuestas, diagnósticos y planes de mejora
supabase/
└── migrations/          # Esquema SQL y políticas RLS
tests/
└── e2e/                 # Suites Playwright + auditoría axe-core (WCAG 2.2 AA)
```

> Para ver el diagrama completo de arquitectura por capas y el detalle por archivo, consulta [docs/guides/architecture.md](docs/guides/architecture.md).

---

## Estrategia de Desarrollo y Calidad

- **Arquitectura Modular orientada a Dominio:** Cada capacidad vive aislada en `src/modules/<dominio>` con contratos TypeScript estrictos (`astro/tsconfigs/strictest`) y validación en runtime con **Zod**.
- **Testing, TDD Pragmático y Accesibilidad Continua:**
  - **Unitario / Dominio:** `Vitest` + cobertura `V8` sobre validaciones, reglas de negocio y filtros puros.
  - **E2E + WCAG 2.2 AA:** `Playwright` + `@axe-core/playwright` ejecutándose en **GitHub Actions** para garantizar 0 violaciones críticas/serias en cada push o PR.
- **CMS de Dominio y Persistencia (`Supabase + RLS`):** Backoffice ligero en Astro SSR (`/admin`) enfocado en gestionar ediciones, expositores, archivo histórico y revisión de postulaciones, con acceso controlado mediante **Row Level Security**.
- **Gestión de Imágenes y Media (`Cloudinary`):** Optimización automática a `AVIF/WebP`, transformaciones responsive y control de dimensiones para proteger Core Web Vitals (`LCP` y `CLS`).
- **Mailing Transaccional (`Resend`):** Envío automatizado de confirmaciones de postulación y notificaciones de estado desde endpoints SSR.
- **E-Commerce Desacoplado (`Adapter Pattern`):** Contrato `CommerceProvider` preparado para integrar **Shopify Storefront API (Headless)** y delegar el checkout a pasarelas y couriers locales de Chile sin acoplar el frontend.

> El plan de ejecución por fases y decisiones de arquitectura se documenta en [docs/proposals/0001-diagnostico-y-roadmap-2027.md](docs/proposals/0001-diagnostico-y-roadmap-2027.md).

---

## Scripts Disponibles

Requiere **Node.js 24+** y **pnpm 11+**.

```bash
# Instalar dependencias
pnpm install

# Levantar entorno de desarrollo (http://localhost:4321)
pnpm dev

# Verificación de tipos (Astro + TypeScript estricto)
pnpm typecheck

# Tests unitarios y reporte de cobertura V8
pnpm test
pnpm test:coverage

# Tests E2E y auditoría de accesibilidad WCAG 2.2 AA (Playwright + axe-core)
pnpm test:e2e
pnpm test:e2e:ui

# Build de producción (Netlify)
pnpm build
```

---

## Documentación (`/docs` — Enfoque Diátaxis)

La documentación del proyecto sigue los principios de **[Diátaxis](https://diataxis.fr/)** para separar guías prácticas, referencias técnicas y propuestas de evolución:

- **[Índice de Documentación](docs/README.md)** — Mapa general de la documentación.
- **Guías y Referencia (`/docs/guides`):**
  - [Arquitectura por Capas y Design System](docs/guides/architecture.md)
  - [Conexión a Servicios (Supabase, Cloudinary, Resend, Netlify, Shopify)](docs/guides/services-setup.md)
  - [Contratos API y Esquemas de Dominio](docs/guides/api-contracts.md)
  - [Guía de Testing, QA y Accesibilidad (Vitest, V8, Playwright, axe-core)](docs/guides/testing-qa.md)
- **Propuestas y Planes de Mejora (`/docs/proposals`):**
  - [0001 — Diagnóstico, Arquitectura 2027 y Roadmap](docs/proposals/0001-diagnostico-y-roadmap-2027.md)
  - [0002 — Pauta de Reunión de Definiciones](docs/proposals/0002-pauta-reunion-definiciones.md)
