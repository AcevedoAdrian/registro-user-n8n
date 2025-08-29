import { z } from "zod";

export const formSchema = z.object({
  nombre: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede exceder 50 caracteres")
    .regex(
      /^[a-zA-ZÀ-ÿ\s]+$/,
      "El nombre solo puede contener letras y espacios"
    ),
  correo: z.email("El correo debe ser un correo electrónico válido"),
  telefono: z
    .string()
    .min(10, "El teléfono debe tener al menos 10 caracteres")
    .max(15, "El teléfono no puede exceder 15 caracteres")
    .regex(/^\d+$/, "El teléfono solo puede contener números"),
  empresa: z
    .string()
    .min(2, "La empresa debe tener al menos 2 caracteres")
    .max(100, "La empresa no puede exceder 100 caracteres"),
});

export type FormData = z.infer<typeof formSchema>;
