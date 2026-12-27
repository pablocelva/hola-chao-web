# Guía de Testing, QA y Accesibilidad

Este proyecto aplica una estrategia de **QA continuo y TDD pragmático** dividida en tres capas, ejecutadas automáticamente en **GitHub Actions** (`.github/workflows/ci.yml`).

---

## 1. Verificación Estática (`typecheck`)
Valida tanto archivos `.astro` como TypeScript en modo estricto (`astro/tsconfigs/strictest` con `exactOptionalPropertyTypes`).

```bash
pnpm typecheck
```

---

## 2. Tests Unitarios y Cobertura V8 (`Vitest`)
Enfocados en **lógica de dominio, validaciones Zod, filtros puros y proveedores de e-commerce**:

- `src/modules/applications/schema.test.ts` — Validación y normalización de postulaciones.
- `src/modules/archive/filter.test.ts` — Filtrado combinado del archivo histórico (ciudad, año, categoría).
- `src/modules/admin/schemas.test.ts` — Validación de login, creación de ediciones y archivo.
- `src/modules/commerce/commerce.test.ts` — Formateo CLP, catálogo mock y acumulación de carrito.
- `src/modules/contact/schema.test.ts` — Validación del formulario de contacto.

```bash
# Ejecutar una vez
pnpm test

# Modo watch para TDD local
pnpm test:watch

# Reporte de cobertura con motor V8 (text, html y lcov en /coverage)
pnpm test:coverage
```

---

## 3. Tests E2E y Accesibilidad WCAG 2.2 AA (`Playwright + axe-core`)
Ubicados en `tests/e2e/home.spec.ts`. Levantan el servidor de Astro (`pnpm dev --host 127.0.0.1 --port 4321`) y verifican en cada ruta pública (`/`, `/archivo`, `/tienda`, `/info`, `/postular`, `/contacto`):
- Renderizado correcto de encabezados principales.
- **0 violaciones** de accesibilidad bajo los estándares `wcag2a`, `wcag2aa`, `wcag21aa` y `wcag22aa` usando `@axe-core/playwright`.

```bash
# Ejecutar suite E2E + axe-core en modo headless
pnpm test:e2e

# Abrir interfaz visual interactiva de Playwright para depuración
pnpm test:e2e:ui
```

> **Nota de CI:** En GitHub Actions, Playwright instala Chromium (`--with-deps`) y ejecuta la suite completa en cada push o Pull Request hacia `main`.
