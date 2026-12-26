import { z } from "zod";

/** Response of GET /portfolio. Money is in centimes. */
export const portfolioSchema = z.object({
  storeCount: z.int().nonnegative(),
  minimumInvestment: z.int().positive(),
});

export type Portfolio = z.infer<typeof portfolioSchema>;
