import { z } from "zod";

export const addProductToCartSchema = z.object({
  // Qual produto está sendo adicionado?
  productVariantId: z.uuid(),
  // Qual a quantidade do produto adicionado?
  quantity: z.number().min(1),
});

export type AddProductToCartSchema = z.infer<typeof addProductToCartSchema>;
