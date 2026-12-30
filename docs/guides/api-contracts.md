# Contratos API y Dominio

Todos los endpoints SSR validan su entrada en runtime mediante **Zod** antes de interactuar con Supabase o Resend.

---

## 1. `POST /api/applications`
Registra una nueva postulación de expositor alineada con las **Bases oficiales (13 y 14 de Febrero 2027)** y envía correo de confirmación vía Resend.

### Request Body (`application/json`)
```json
{
  "editionId": "550e8400-e29b-41d4-a716-446655440000",
  "participationMode": "solito",
  "contactName": "Camila Rojas",
  "brandName": "Taller Risografía Sur",
  "email": "camila@risosur.cl",
  "phone": "+56 9 8765 4321",
  "category": "ilustracion",
  "projectLinks": "https://instagram.com/risosur.cl",
  "workImages": ["foto-1.jpg", "foto-2.jpg"],
  "acceptedBases": true
}
```
- `participationMode`: `"solito" | "colectivo"`
- `category`: `"ilustracion" | "publicaciones" | "papeleria" | "vestuario" | "objetos" | "musica"`
- `workImages`: entre **2 y 3** imágenes.

### Respuestas
- `201 Created`: `{ "message": "¡Postulación recibida con éxito! Te contactaremos por correo." }`
- `400 Bad Request`: `{ "message": "Revisa los campos obligatorios de tu postulación.", "errors": { ... } }`
- `500 Internal Server Error`: Error de persistencia en Supabase.

---

## 2. `POST /api/contact`
Envía consultas, propuestas o mensajes de prensa al correo oficial (`contactoholachao@gmail.com`) vía Resend.

### Request Body (`application/json`)
```json
{
  "name": "Diego Fuentes",
  "email": "diego@concepcion.cl",
  "topic": "propuesta",
  "message": "Hola, me gustaría proponer un taller de serigrafía."
}
```
- `topic`: `"duda" | "propuesta" | "prensa" | "otro"`

---

## 3. Endpoints Protegidos de Administración (`/api/admin/*`)
Requieren sesión válida en la cookie `HttpOnly` `hc_admin_token` (Supabase Auth). En modo local sin credenciales Supabase, operan en modo demo.

- **`POST /api/admin/auth/login`**: Valida `{ email, password }` contra Supabase Auth y emite cookie `hc_admin_token`.
- **`POST /api/admin/auth/logout`**: Elimina la cookie `hc_admin_token`.
- **`PATCH /api/admin/applications/:id`**: Actualiza `{ status: "pending" | "approved" | "rejected" | "waitlist" }`.
- **`POST /api/admin/editions`**: Crea una nueva edición en `public.editions`.
- **`POST /api/admin/archive`**: Crea un nuevo registro histórico en `public.archive_items` (requiere `cloudinaryPublicId` y `altText`).

---

## 4. Contrato E-Commerce (`CommerceProvider`)
Definido en `src/modules/commerce/types.ts` (implementado por `MockCommerceProvider` y `ShopifyStorefrontProvider`):
- `listProducts(): Promise<Product[]>`
- `getProductByHandle(handle: string): Promise<Product | null>`
- `createCart(): Promise<Cart>`
- `addCartLine(cartId: string, productId: string, quantity: number): Promise<Cart>`
