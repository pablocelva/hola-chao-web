import { z } from 'zod';

export const applicationSchema = z.object({
  editionId: z.string().uuid('El ID de edición debe ser un UUID válido'),
  brandName: z
    .string()
    .trim()
    .min(2, 'El nombre de marca o proyecto debe tener al menos 2 caracteres')
    .max(80, 'El nombre no puede superar los 80 caracteres'),
  contactName: z.string().trim().min(2, 'Ingresa tu nombre de contacto').max(80),
  email: z.string().trim().email('Ingresa un correo electrónico válido'),
  city: z.enum(['Concepción', 'Santiago', 'Otra'], {
    errorMap: () => ({ message: 'Selecciona una ciudad válida' }),
  }),
  category: z.enum(['ilustracion', 'diseno', 'manufactura', 'editorial', 'musica', 'otro']),
  instagramHandle: z
    .string()
    .trim()
    .regex(/^@?[a-zA-Z0-9._]{1,30}$/, 'Ingresa un usuario de Instagram válido')
    .transform((val) => (val.startsWith('@') ? val : `@${val}`)),
  portfolioUrl: z.string().trim().url('Ingresa una URL válida').optional().or(z.literal('')),
  description: z
    .string()
    .trim()
    .min(20, 'Cuéntanos un poco más sobre tu proyecto (mínimo 20 caracteres)')
    .max(600, 'Máximo 600 caracteres'),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
export type ApplicationData = z.output<typeof applicationSchema>;
