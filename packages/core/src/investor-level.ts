/** Minimum total invested for each level, in centimes, lowest first. */
export const INVESTOR_LEVELS = [
  { name: "Basic", minimum: 10_000_00 },
  { name: "Active", minimum: 50_000_00 },
  { name: "Premium", minimum: 150_000_00 },
] as const;

export type InvestorLevel = (typeof INVESTOR_LEVELS)[number]["name"];

export const MINIMUM_INVESTMENT = INVESTOR_LEVELS[0].minimum;

/** Returns null below the minimum investment. */
export function getInvestorLevel(totalCentimes: number): InvestorLevel | null {
  return (
    INVESTOR_LEVELS.findLast((level) => totalCentimes >= level.minimum)?.name ??
    null
  );
}
