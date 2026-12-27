export interface EditionHighlight {
  id: string;
  slug: string;
  title: string;
  city: 'Concepción' | 'Santiago';
  venue: string;
  datesLabel: string;
  entryLabel: string;
  applicationsOpen: boolean;
  summary: string;
}

export const CURRENT_EDITION: EditionHighlight = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  slug: 'festival-concepcion-2027',
  title: 'Festival Hola Chao Concepción',
  city: 'Concepción',
  venue: 'Por confirmar · Concepción, Biobío',
  datesLabel: 'Próxima edición 2027',
  entryLabel: 'Entrada liberada',
  applicationsOpen: true,
  summary:
    'Encuentro de dibujo, diseño independiente, manufactura local y música en vivo. Convocatoria abierta para expositores, ilustradores y proyectos creativos.',
};

export const FEATURED_CATEGORIES = [
  {
    name: 'Dibujo & Ilustración',
    detail: 'Prints, risografía, fanzines, stickers y obra gráfica original.',
  },
  {
    name: 'Diseño & Manufactura',
    detail: 'Indumentaria, serigrafía, cerámica, accesorios y objetos de autor.',
  },
  {
    name: 'Música en Vivo',
    detail: 'Bandas, solistas y DJs de la escena independiente de Concepción y Santiago.',
  },
] as const;
