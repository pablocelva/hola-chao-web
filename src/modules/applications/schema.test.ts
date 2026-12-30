import { describe, expect, it } from 'vitest';
import { applicationSchema } from './schema';

describe('applicationSchema (Bases oficiales Febrero 2027)', () => {
  const validPayload = {
    editionId: '550e8400-e29b-41d4-a716-446655440000',
    participationMode: 'solito' as const,
    contactName: 'Camila Rojas',
    brandName: 'Taller Risografía Sur',
    email: 'camila@risosur.cl',
    phone: '+56 9 8765 4321',
    category: 'ilustracion' as const,
    projectLinks: 'https://instagram.com/risosur.cl',
    workImages: ['foto-1.jpg', 'foto-2.jpg'],
    acceptedBases: true as const,
  };

  it('acepta una postulación completa según las bases oficiales', () => {
    const result = applicationSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('rechaza si faltan imágenes (menos de 2), teléfono inválido o no acepta bases', () => {
    const result = applicationSchema.safeParse({
      ...validPayload,
      phone: '123',
      workImages: ['solo-una.jpg'],
      acceptedBases: false,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.phone).toBeDefined();
      expect(fields.workImages).toBeDefined();
      expect(fields.acceptedBases).toBeDefined();
    }
  });
});
