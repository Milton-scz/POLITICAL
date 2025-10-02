import z from "zod";

export const FormSchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  price: z
    .number()
    .min(0, "El precio debe ser un número positivo")
    .nullable()
    .refine((val) => val !== null, {
      message: "El precio es requerido",
    }),
  currency: z.string().min(1, "La moneda es obligatoria"),
  description_short: z.string().optional(),
  description_long: z.string().optional(),
  image_url: z
    .string()
    .optional()
    .superRefine((val, ctx) => {
      if (!val) return;
      try {
        new URL(val);
      } catch {
        ctx.addIssue({
          code: "custom",
          message: "Debe ser una URL válida",
        });
      }
      if (!/\.(jpg|jpeg|png|webp|gif|svg)$/i.test(val)) {
        ctx.addIssue({
          code: "custom",
          message:
            "Debe terminar con un formato de imagen (jpg, png, webp, gif, svg)",
        });
      }
    }),
  categories: z
    .array(z.string())
    .min(1, "Debes agregar al menos una categoría"),
});
