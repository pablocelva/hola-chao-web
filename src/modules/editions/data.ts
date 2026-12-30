export const OFFICIAL_EMAIL = 'contactoholachao@gmail.com';
export const BASES_PDF_URL =
  'https://drive.google.com/file/d/1SjNj-7r9171vX2xohKmM8FUgGGCqB8VT/view';
export const ACTIVE_GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdb32blDGHkgJS2m0WkO-3cmmuhajdnDexsVubTnkpD1Fez5A/viewform';

export interface EditionHighlight {
  id: string;
  slug: string;
  title: string;
  city: 'Concepción' | 'Santiago';
  venue: string;
  address: string;
  datesLabel: string;
  scheduleLabel: string;
  setupLabel: string;
  entryLabel: string;
  applicationsOpen: boolean;
  summary: string;
}

export const IMMEDIATE_EDITION: EditionHighlight = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  slug: 'santiago-enero-2027',
  title: 'Feria Hola Chao Santiago — 2 y 3 de Enero',
  city: 'Santiago',
  venue: 'Espacio Veta',
  address: 'Santo Domingo 1060, Santiago Centro',
  datesLabel: '2 y 3 de Enero',
  scheduleLabel: '14:00 a 20:00 hrs',
  setupLabel: 'Desde las 13:00 hrs',
  entryLabel: 'Entrada liberada',
  applicationsOpen: false,
  summary:
    'Edición de verano este fin de semana en Espacio Veta con expositores confirmados y música en vivo. Postulaciones cerradas.',
};

export const CURRENT_EDITION: EditionHighlight = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  slug: 'santiago-febrero-2027',
  title: 'Feria Hola Chao · 13 y 14 de Febrero',
  city: 'Santiago',
  venue: 'Espacio Veta',
  address: 'Santo Domingo 1060, Santiago Centro',
  datesLabel: '13 y 14 de Febrero 2027',
  scheduleLabel: '14:00 a 20:00 hrs',
  setupLabel: 'Montaje desde las 13:00 hrs',
  entryLabel: 'Entrada liberada',
  applicationsOpen: true,
  summary:
    'Versión de dos días en Espacio Veta con selección de DJs, bandas, actividades y puestos de dibujo, diseño independiente y manufactura. Convocatoria abierta.',
};

export const OFFICIAL_CATEGORIES = [
  {
    value: 'ilustracion',
    name: 'Ilustración y Artes Gráficas',
    detail: 'Prints, pósters, collages y obras originales.',
  },
  {
    value: 'publicaciones',
    name: 'Publicaciones Independientes',
    detail: 'Fanzines, cómics y libros de artista.',
  },
  {
    value: 'papeleria',
    name: 'Papelería y Accesorios',
    detail: 'Stickers, libretas, pins y parches.',
  },
  {
    value: 'vestuario',
    name: 'Diseño de Vestuario de Autor',
    detail: 'Serigrafía, ropa intervenida, tote bags y vintage.',
  },
  {
    value: 'objetos',
    name: 'Objetos de Diseño',
    detail: 'Joyería, objetos editoriales, cerámica, entre otros.',
  },
  {
    value: 'musica',
    name: 'Sellos de Música Independiente',
    detail: 'Cassettes, vinilos y CD vintage o usados.',
  },
] as const;

export const BASES_CONDITIONS = {
  standPriceTotal: '$80.000 (IVA incluido por ambos días)',
  standDeposit: '$40.000 (50% al quedar seleccionado para reservar cupo)',
  maxArtistsPerStand: 'Individual o compartido (máximo 2 artistas por stand)',
  includes: [
    '1 mesa de 1,50 × 80 cm',
    '2 sillas plegables',
    'Participación en el Concurso HOLACHAO (10 premios a repartir)',
    'Difusión en parrilla de redes sociales y registros audiovisuales del evento',
  ],
  prohibitedNote:
    'Queda estrictamente prohibido el uso de inteligencia artificial (IA) en ilustraciones, así como la reventa de productos industriales, copias de obras de terceros o material explícito.',
  safeSpaceNote:
    'Feria Hola Chao es un espacio seguro y familiar: no se aceptará bajo ninguna circunstancia material que promueva odio, discriminación o violencia.',
} as const;
