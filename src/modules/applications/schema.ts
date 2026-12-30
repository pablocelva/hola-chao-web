import { z } from 'zod';

export const applicationSchema = z.object({
  editionId: z.string().uuid('El ID de edición debe ser un UUID válido'),
  participationMode: z.enum(['solito', 'colectivo'], {
    errorMap: () => ({ message: 'Indica si postulas solito o en colectivo' }),
  }),
  contactName: z
    .string()
    .trim()
    .min(2, 'Ingresa el nombre del postulante')
    .max(80, 'Máximo 80 caracteres'),
  brandName: z
    .string()
    .trim()
    .min(2, 'Ingresa el nombre de tu proyecto o proyectos')
    .max(120, 'Máximo 120 caracteres'),
  email: z.string().trim().email('Ingresa un correo electrónico válido'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,20}$/, 'Ingresa un número de teléfono válido (ej. +56 9 1234 5678)'),
  category: z.enum(['ilustracion', 'publicaciones', 'papeleria', 'vestuario', 'objetos', 'musica']),
  projectLinks: z
    .string()
    .trim()
    .min(4, 'Ingresa el link de tu o tus proyectos (Instagram, web o portafolio)')
    .max(300, 'Máximo 300 caracteres'),
  workImages: z
    .array(z.string().min(1))
    .min(2, 'Adjunta al menos 2 imágenes de tu trabajo')
    .max(5, 'Puedes adjuntar hasta 5 imágenes'),
  acceptedBases: z.literal(true, {
    errorMap: () => ({ message: 'Debes aceptar las bases para enviar tu postulación' }),
  }),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
export type ApplicationData = z.output<typeof applicationSchema>;
