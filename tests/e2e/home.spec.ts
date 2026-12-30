import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PUBLIC_ROUTES = [
  { path: '/', heading: /Feria Hola Chao · 13 y 14 de Febrero/i },
  { path: '/archivo', heading: /Archivo 2009–2027/i },
  { path: '/tienda', heading: /Tienda de Diseño Local/i },
  { path: '/info', heading: /Desde 2009 impulsando el diseño independiente/i },
  { path: '/postular', heading: /Postula a Feria Hola Chao · 13 y 14 de Febrero/i },
  { path: '/contacto', heading: /Contacto/i },
];

test.describe('Rutas públicas — Feria Hola Chao (Fase 1)', () => {
  for (const route of PUBLIC_ROUTES) {
    test(`${route.path} renderiza correctamente y cumple WCAG 2.2 AA`, async ({ page }) => {
      await page.goto(route.path);

      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();

      const accessibilityScanResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(accessibilityScanResults.violations).toEqual([]);
    });
  }
});
