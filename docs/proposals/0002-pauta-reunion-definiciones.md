# Propuesta 0002 — Pauta de Reunión de Definiciones (Feria Hola Chao)

- **Estado:** Borrador para reunión de alineamiento
- **Objetivo:** Cerrar definiciones de negocio, contrato de datos, identidad visual, infraestructura y operación post-fondo con el equipo de Feria Hola Chao.

---

## 1. Contrato de Datos y Flujo de Postulación
- [ ] **Campos obligatorios de postulación:** Confirmar si además de marca, contacto, correo, ciudad, categoría, Instagram, portafolio y descripción se requiere pedir:
  - RUT y teléfono/WhatsApp.
  - Cantidad de mesas/espacio o si comparte puesto.
  - Subida directa de fotos de productos (Cloudinary) o solo enlace a portafolio/Instagram.
- [ ] **Cuota de participación:** ¿Es gratuita/seleccionada o tiene costo de stand? Si tiene costo, ¿se coordina por transferencia tras aprobar o requiere pago en línea?
- [ ] **Categorías oficiales:** Validar si los rubros son `Ilustración`, `Diseño`, `Manufactura`, `Editorial`, `Música` u otros.
- [ ] **Textos de correos automáticos (Resend):** Definir los mensajes para los estados `recibida`, `aprobada`, `rechazada` y `lista de espera`.

## 2. Contenido e Información del Festival (Concepción)
- [ ] **Edición actual:** Fechas exactas, dirección/lugar (para enlace a mapa), horarios, lineup musical confirmado y fecha de cierre de postulaciones.
- [ ] **Archivo histórico (2009–2027):** Qué ediciones tienen material disponible, quién curará/subirá las fotos en `/admin` y qué créditos (fotografía/ilustración) deben figurar.
- [ ] **Textos institucionales:** Historia/manifiesto desde 2009 y preguntas frecuentes reales (FAQ) para `/` y `/info`.

## 3. Guía de Diseño y Material Visual
- [ ] **Assets oficiales:** Solicitar en alta resolución (SVG / PNG transparente):
  - Logotipo y tipografías oficiales de Feria Hola Chao.
  - Personajes icónicos (sol y luna), bordes/stickers y texturas (grano, *tie-dye*).
  - Códigos de color exactos (hex) si cuentan con manual de marca.
- [ ] **Formato fotográfico:** Definir relación de aspecto estándar para expositores y archivo (ej. `1:1` estilo Instagram o `4:3`) para configurar recortes automáticos en Cloudinary.
- [ ] **Referencia estética:** Validar equilibrio entre minimalismo editorial (ref. `extra-vitamins.com`) y gráfica *zine* pastel de Hola Chao.

## 4. Infraestructura, Dominio y Sostenibilidad Post-Fondo
- [ ] **Dominio y correo institucional:** Confirmar dominio (ej. `feriaholachao.cl` en NIC Chile) y casilla oficial para configurar Netlify y verificar Resend.
- [ ] **Titularidad de cuentas:** Crear cuentas de **Supabase**, **Cloudinary**, **Resend** y **Netlify** bajo un correo institucional de la feria para facilitar la rendición del fondo y la autonomía a largo plazo.
- [ ] **Usuarios administradores:** Definir qué correos del equipo tendrán acceso a `/admin` (Supabase Auth).

## 5. Futuro de la Tienda (Fase 3)
- [ ] **Modelo comercial:** Definir si venderá solo merch oficial de Hola Chao o funcionará como catálogo multi-expositor (logística centralizada vs. por vendedor).
- [ ] **Presupuesto operativo:** Confirmar disponibilidad para asumir la mensualidad de **Shopify** y comisiones de pasarelas chilenas (Webpay/MercadoPago/Flow) al activar `PUBLIC_ENABLE_STORE=true`.

---

## Demo sugerida para mostrar en la reunión (`pnpm dev`)
1. `/` — Home editorial, ediciones anteriores, FAQ y CTAs.
2. `/archivo` — Filtros por ciudad, año y tipo de registro.
3. `/postular` — Flujo de postulación con validación accesible.
4. `/admin` — Panel de revisión de postulaciones, creación de ediciones y carga de archivo.
