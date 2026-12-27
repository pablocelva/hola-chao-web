import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('Ingresa un correo electrónico válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const editionSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, 'El slug solo puede contener minúsculas, números y guiones'),
  title: z.string().trim().min(3, 'Ingresa un título de edición').max(120),
  city: z.enum(['Concepción', 'Santiago', 'Otra']),
  venue: z.string().trim().min(3, 'Ingresa el lugar del evento').max(140),
  startsAt: z.string().min(1, 'Fecha de inicio requerida'),
  endsAt: z.string().min(1, 'Fecha de término requerida'),
  isCurrent: z.boolean().default(false),
  applicationsOpen: z.boolean().default(true),
  summary: z.string().trim().max(500).optional().or(z.literal('')),
});

export const archiveItemSchema = z.object({
  year: z.coerce.number().int().min(2009, 'Año mínimo 2009').max(2100, 'Año inválido'),
  city: z.enum(['Concepción', 'Santiago', 'Otra']),
  title: z.string().trim().min(3, 'Ingresa un título').max(120),
  cloudinaryPublicId: z.string().trim().min(2, 'Ingresa el Public ID de Cloudinary'),
  altText: z.string().trim().min(10, 'Describe la imagen para accesibilidad (mín. 10 caracteres)'),
  credits: z.string().trim().max(100).optional().or(z.literal('')),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type EditionInput = z.infer<typeof editionSchema>;
export type ArchiveItemInput = z.infer<typeof archiveItemSchema>;
