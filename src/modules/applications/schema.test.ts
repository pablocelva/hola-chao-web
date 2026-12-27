import { describe, expect, it } from 'vitest';
import { applicationSchema } from './schema';

describe('applicationSchema', () => {
  const validPayload = {
    editionId: '550e8400-e29b-41d4-a716-446655440000',
    brandName: 'Taller Risografía Sur',
    contactName: 'Camila Rojas',
    email: 'camila@risosur.cl',
    city: 'Concepción' as const,
    category: 'ilustracion' as const,
    instagramHandle: 'risosur.cl',
    portfolioUrl: 'https://risosur.cl',
    description: 'Fanzines, prints en risografía y stickers hechos en Concepción.',
  };

  it('acepta una postulación válida y normaliza el handle de Instagram con @', () => {
    const result = applicationSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.instagramHandle).toBe('@risosur.cl');
    }
  });

  it('rechaza un correo inválido o descripción demasiado corta', () => {
    const result = applicationSchema.safeParse({
      ...validPayload,
      email: 'no-es-un-correo',
      description: 'Muy corto',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.email).toBeDefined();
      expect(fields.description).toBeDefined();
    }
  });
});
