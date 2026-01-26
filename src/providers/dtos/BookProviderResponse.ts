import { z } from "zod";

export const BookProviderResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  author: z.string(),
  units_sold: z.number(),
  price: z.number(),
});

export type BookProviderResponse = z.infer<typeof BookProviderResponseSchema>;
