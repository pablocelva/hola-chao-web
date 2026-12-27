import { describe, expect, it } from 'vitest';
import { contactSchema } from './schema';

describe('contactSchema', () => {
  it('acepta una consulta o propuesta válida', () => {
    const result = contactSchema.safeParse({
      name: 'Diego Fuentes',
      email: 'diego@concepcion.cl',
      topic: 'propuesta',
      message: 'Hola, me gustaría proponer un taller de serigrafía para la edición en Concepción.',
    });
    expect(result.success).toBe(true);
  });

  it('rechaza correo inválido o mensaje demasiado corto', () => {
    const result = contactSchema.safeParse({
      name: 'D',
      email: 'no-valido',
      topic: 'duda',
      message: 'Hola',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });
});
