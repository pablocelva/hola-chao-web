# Contratos API y Dominio

Todos los endpoints SSR validan su entrada en runtime mediante **Zod** antes de interactuar con Supabase o Resend.

## 1. `POST /api/applications`
Registra una nueva postulación de expositor para una edición abierta y envía correo de confirmación.

### Request Body (`application/json`)
```json
{
  "editionId": "550e8400-e29b-41d4-a716-446655440000",
  "brandName": "Taller Risografía Sur",
  "contactName": "Camila Rojas",
  "email": "camila@risosur.cl",
  "city": "Concepción",
  "category": "ilustracion",
  "instagramHandle": "@risosur.cl",
  "portfolioUrl": "https://risosur.cl",
  "description": "Fanzines, prints en risografía y stickers hechos en Concepción."
}
```

### Respuestas
- `201 Created`: `{ "message": "¡Postulación recibida con éxito! Te contactaremos por correo." }`
- `400 Bad Request`: `{ "message": "Datos de postulación inválidos.", "errors": { ... } }`
- `500 Internal Server Error`: Error de persistencia en Supabase.

---

## 2. `PATCH /api/admin/applications/:id`
Actualiza el estado de revisión de una postulación desde `/admin`.

### Request Body (`application/json`)
```json
{
  "status": "approved"
}
```
Estados permitidos: `"pending" | "approved" | "rejected" | "waitlist"`.

### Respuestas
- `200 OK`: `{ "id": "...", "status": "approved" }`
- `400 Bad Request`: ID faltante o estado inválido.

---

## 3. Contrato E-Commerce (`CommerceProvider`)
Definido en `src/modules/commerce/types.ts` para desacoplar la UI de la futura tienda respecto al proveedor (Shopify Storefront API en Fase 3):
- `listProducts(): Promise<Product[]>`
- `getProductByHandle(handle: string): Promise<Product | null>`
- `createCart(): Promise<Cart>`
- `addCartLine(cartId: string, productId: string, quantity: number): Promise<Cart>`
