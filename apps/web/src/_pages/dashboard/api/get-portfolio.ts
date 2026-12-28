import { API_URL } from "@chorka/auth/config";
import { portfolioSchema, type Portfolio } from "@chorka/contracts";

/** Returns null when the API cannot be reached. */
export async function getPortfolio(): Promise<Portfolio | null> {
  const response = await fetch(`${API_URL}/portfolio`, {
    cache: "no-store",
  }).catch(() => null);
  if (!response?.ok) return null;
  return portfolioSchema.parse(await response.json());
}
