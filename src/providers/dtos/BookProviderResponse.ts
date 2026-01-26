import { z } from "zod";

export const BookProviderResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  author: z.string(),
  unitsSold: z.number(),
  price: z.number(),
});

export type BookProviderResponse = z.infer<typeof BookProviderResponseSchema>;
