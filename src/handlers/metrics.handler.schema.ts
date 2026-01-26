import { z } from "zod";

export const MetricsQueryParamsSchema = z.object({
  author: z.string().optional(),
});

export type MetricsQueryParams = z.infer<typeof MetricsQueryParamsSchema>;
