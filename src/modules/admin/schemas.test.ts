import { describe, expect, it } from 'vitest';
import { archiveItemSchema, editionSchema, loginSchema } from './schemas';

describe('admin schemas', () => {
  it('valida credenciales de login', () => {
    expect(
      loginSchema.safeParse({ email: 'equipo@feriaholachao.cl', password: 'secret-password' })
        .success,
    ).toBe(true);
    expect(loginSchema.safeParse({ email: 'mal-correo', password: '123' }).success).toBe(false);
  });

  it('valida creación de edición y rechaza slugs con espacios', () => {
    const valid = editionSchema.safeParse({
      slug: 'festival-concepcion-2027',
      title: 'Festival Hola Chao Concepción 2027',
      city: 'Concepción',
      venue: 'Parque Ecuador',
      startsAt: '2027-03-15T14:00:00Z',
      endsAt: '2027-03-16T20:00:00Z',
      isCurrent: true,
      applicationsOpen: true,
      summary: 'Edición financiada por fondo cultural.',
    });
    expect(valid.success).toBe(true);

    const invalid = editionSchema.safeParse({
      slug: 'Slug Con Espacios',
      title: 'Test',
      city: 'Concepción',
      venue: 'Lugar',
      startsAt: '2027-03-15',
      endsAt: '2027-03-16',
    });
    expect(invalid.success).toBe(false);
  });

  it('valida registro de archivo histórico desde 2009', () => {
    const valid = archiveItemSchema.safeParse({
      year: '2009',
      city: 'Concepción',
      title: 'Primera Feria Hola Chao',
      cloudinaryPublicId: 'hola-chao/2009/afiche-01',
      altText: 'Afiche original de la primera edición en Concepción 2009',
      credits: 'Archivo Hola Chao',
    });
    expect(valid.success).toBe(true);

    const tooOld = archiveItemSchema.safeParse({
      year: 2005,
      city: 'Concepción',
      title: 'Muy antiguo',
      cloudinaryPublicId: 'id',
      altText: 'Texto alternativo válido para test',
    });
    expect(tooOld.success).toBe(false);
  });
});
