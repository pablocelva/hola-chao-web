import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Ingresa tu nombre (mínimo 2 caracteres)').max(80),
  email: z.string().trim().email('Ingresa un correo electrónico válido'),
  topic: z.enum(['duda', 'propuesta', 'prensa', 'otro'], {
    errorMap: () => ({ message: 'Selecciona un motivo de contacto' }),
  }),
  message: z
    .string()
    .trim()
    .min(15, 'Cuéntanos un poco más (mínimo 15 caracteres)')
    .max(1000, 'Máximo 1000 caracteres'),
});

export type ContactInput = z.infer<typeof contactSchema>;
