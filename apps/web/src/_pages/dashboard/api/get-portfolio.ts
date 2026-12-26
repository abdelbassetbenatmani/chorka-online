import { portfolioSchema, type Portfolio } from "@chorka/contracts";

// shortcut: fixed local URL, move it to an environment variable before deploying
const API_URL = "http://localhost:4000";

/** Returns null when the API cannot be reached. */
export async function getPortfolio(): Promise<Portfolio | null> {
  const response = await fetch(`${API_URL}/portfolio`, {
    cache: "no-store",
  }).catch(() => null);
  if (!response?.ok) return null;
  return portfolioSchema.parse(await response.json());
}
