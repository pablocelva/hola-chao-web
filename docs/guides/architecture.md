# Arquitectura por Capas y Design System

## 1. Principio Rector
El proyecto utiliza **Astro 5 en modo híbrido** (`output: 'static'` con adaptador `@astrojs/netlify` y `export const prerender = false` únicamente en rutas SSR/API). Esto permite entregar HTML estático ultrarrápido para el contenido público e hidratar **islas React** solo donde hay interactividad real.

## 2. Arquitectura a Nivel de Capas

```mermaid
flowchart TB
    subgraph Presentation ["Capa de Presentación (Astro + React Islands + CSS Modules)"]
        Static["Páginas Estáticas SSG<br/>/, /archivo, /info, /contacto"]
        Islands["Islas Interactivas React<br/>ApplicationForm, ArchiveGallery, AdminDashboard"]
        Tokens["Design System<br/>tokens.css + global.css (WCAG AAA sobre pastel)"]
    end

    subgraph Application ["Capa de Aplicación y Dominio (src/modules/)"]
        Editions["editions/"]
        Applications["applications/ (Zod)"]
        Archive["archive/ (Filtros puros)"]
        Admin["admin/"]
        Commerce["commerce/ (Adapter Pattern)"]
    end

    subgraph Edge ["Capa API / SSR (Netlify Functions)"]
        ApiApps["POST /api/applications"]
        ApiAdmin["PATCH /api/admin/applications/:id"]
    end

    subgraph Infra ["Capa de Servicios Externos"]
        Supabase["Supabase (Postgres + Auth + RLS)"]
        Cloudinary["Cloudinary (AVIF/WebP Media)"]
        Resend["Resend (Emails Transaccionales)"]
        Shopify["Shopify Storefront API (Fase 3)"]
    end

    Presentation --> Application
    Islands --> Edge
    Edge --> Application
    Edge --> Supabase
    Edge --> Resend
    Presentation --> Cloudinary
    Commerce -.-> Shopify
```

## 3. Estructura de Carpetas y Archivos

```text
hola-chao/
├── .github/workflows/
│   └── ci.yml                               # Pipeline CI: typecheck, Vitest+V8, build, Playwright+axe
├── docs/
│   ├── README.md                            # Índice Diátaxis
│   ├── guides/
│   │   ├── architecture.md                  # Arquitectura por capas y Design System
│   │   ├── services-setup.md                # Conexión a Supabase, Cloudinary, Resend, Netlify y Shopify
│   │   └── api-contracts.md                 # Contratos REST SSR y CommerceProvider
│   └── proposals/
│       └── 0001-diagnostico-y-roadmap-2027.md
├── src/
│   ├── modules/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx           # Isla React de gestión de postulaciones
│   │   │   └── AdminDashboard.module.css
│   │   ├── applications/
│   │   │   ├── ApplicationForm.tsx          # Isla React de postulación accesible
│   │   │   ├── ApplicationForm.module.css
│   │   │   ├── schema.ts                    # Validación Zod de postulaciones
│   │   │   └── schema.test.ts               # Tests unitarios Vitest
│   │   ├── archive/
│   │   │   ├── ArchiveGallery.tsx           # Isla React filtrable por año/ciudad/categoría
│   │   │   ├── ArchiveGallery.module.css
│   │   │   ├── data.ts                      # Datos semilla 2009–2027
│   │   │   ├── types.ts                     # Tipos y funciones puras de filtrado
│   │   │   └── filter.test.ts               # Tests unitarios Vitest
│   │   ├── commerce/
│   │   │   └── types.ts                     # Contrato CommerceProvider (Shopify Fase 3)
│   │   └── editions/
│   │       └── data.ts                      # Datos de edición actual (Concepción)
│   ├── shared/
│   │   ├── layouts/
│   │   │   └── BaseLayout.astro             # Layout HTML5 semántico + skip-link
│   │   ├── styles/
│   │   │   ├── tokens.css                   # Paleta Hola Chao, escala fluida y espaciado
│   │   │   └── global.css                   # Reset @layer, grano risografía, focus y reduced-motion
│   │   └── ui/
│   │       ├── SiteHeader.astro             # Navegación principal con aria-current
│   │       ├── SiteHeader.module.css
│   │       ├── SiteFooter.astro             # Pie de página institucional
│   │       └── SiteFooter.module.css
│   └── pages/
│       ├── index.astro / index.module.css   # Home editorial
│       ├── archivo.astro                    # Archivo histórico 2009–2027
│       ├── info.astro / info.module.css     # Historia, curatorial y FAQ
│       ├── postular.astro                   # Página de postulación
│       ├── contacto.astro                   # Canales de contacto
│       ├── admin/
│       │   └── index.astro                  # Backoffice SSR (/admin)
│       └── api/
│           ├── applications.ts              # POST /api/applications (Supabase + Resend)
│           └── admin/applications/[id].ts   # PATCH /api/admin/applications/:id
├── supabase/migrations/
│   └── 0001_initial_schema.sql              # Tablas editions, exhibitors, applications, archive_items + RLS
├── tests/e2e/
│   └── home.spec.ts                         # Smoke E2E + auditoría WCAG 2.2 AA con axe-core
├── astro.config.mjs                         # Astro 5 + React + Netlify + dominio Cloudinary
├── netlify.toml                             # Configuración de despliegue Netlify
├── playwright.config.ts                     # Configuración E2E Playwright
├── vitest.config.ts                         # Configuración Vitest + cobertura V8
└── tsconfig.json                            # TypeScript estricto y path aliases
```

## 4. Sistema de Diseño y Accesibilidad (WCAG 2.2 AA)
- **Identidad:** Paleta pastel de Feria Hola Chao (rosado `--hc-pink-pastel`, celeste `--hc-cyan-pastel`) con textura de grano risografía y estructura editorial minimalista.
- **Contraste garantizado:** Toda tipografía sobre fondos pastel usa tinta negra profunda (`#111111`), logrando contraste > 10:1 (WCAG AAA).
- **Aislamiento de estilos:** **CSS Modules** para componentes + `@layer` en `global.css` para evitar conflictos de especificidad.
- **Movimiento y teclado:** Soporte nativo para `prefers-reduced-motion`, `.skip-link` y `:focus-visible`.
