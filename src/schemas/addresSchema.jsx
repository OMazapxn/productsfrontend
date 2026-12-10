import { z } from 'zod';

export const addressSchema = z.object({
    name: z.string()
            .trim()
            .min(3, 'El nombre debe tener al menos 3 caracteres')
            .max(50, 'El nombre es demasiado largo')
            .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, { message: 'Solo se permiten letras y espacios' }),
    address: z.string()
            .trim()
            .min(5, 'La dirección debe tener al menos 5 caracteres')
            .max(100, 'La dirección es demasiado larga'),
    phone: z.string()
            .trim()
            .min(7, 'El teléfono debe tener al menos 7 caracteres')
            .max(20, 'El teléfono no puede exceder 20 caracteres')
            .regex(/^[\d\s\+\-\(\)]{7,20}$/, 'Número de teléfono inválido'),
});
