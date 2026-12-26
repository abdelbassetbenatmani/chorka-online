export const STORE_COUNT = 24;
export const MONTH_COUNT = 12;

/** Small seeded generator, so the server and the browser build the same year. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

/** Invented results in percent, one list of 24 stores per month. Not real Chorka data. */
export function exampleYear(seed: number): number[][] {
  const random = seeded(seed);
  return Array.from({ length: MONTH_COUNT }, () => {
    const market = random() * 5 - 2;
    return Array.from({ length: STORE_COUNT }, () =>
      round(market + (random() + random() - 1) * 4.5),
    );
  });
}

export const average = (results: number[]) =>
  round(results.reduce((sum, result) => sum + result, 0) / results.length);

/** Month one is mixed and four months lose money, so the first rug shows both sides. */
export const FIRST_SEED = 11;

/** Example figures for the report table, in centimes. */
export const REPORT_ROWS = [
  {
    number: "07",
    sector: "fashion",
    revenue: 412_000_00,
    expenses: 338_000_00,
  },
  {
    number: "12",
    sector: "electronics",
    revenue: 655_000_00,
    expenses: 691_000_00,
  },
  { number: "18", sector: "home", revenue: 298_000_00, expenses: 241_500_00 },
  {
    number: "21",
    sector: "fashion",
    revenue: 187_000_00,
    expenses: 171_000_00,
  },
] as const;
