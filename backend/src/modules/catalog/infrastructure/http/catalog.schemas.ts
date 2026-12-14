import { z } from "zod";
import { objectIdSchema } from "../../../../shared/infrastructure/http/schemas";

export const createCategorySchema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(80),
});

export const listProductsQuerySchema = z.object({
  q: z.string().trim().optional(),
  categoryId: objectIdSchema.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

const imageSchema = z
  .string()
  .trim()
  .refine(
    (v) => v.startsWith("/") || /^https?:\/\//i.test(v),
    "Cada imagen debe ser una URL o una ruta que empiece con /",
  );

const productFields = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(120),
  description: z
    .string()
    .trim()
    .min(1, "La descripción es obligatoria")
    .max(2000),
  priceInCents: z
    .number()
    .int("El precio debe estar en centavos (entero)")
    .positive("El precio debe ser mayor a 0"),
  stock: z
    .number()
    .int("El stock debe ser un entero")
    .min(0, "El stock no puede ser negativo"),
  categoryId: objectIdSchema,
  images: z.array(imageSchema).default([]),
});

export const createProductSchema = productFields;
export const updateProductSchema = productFields.extend({
  isActive: z.boolean(),
});
