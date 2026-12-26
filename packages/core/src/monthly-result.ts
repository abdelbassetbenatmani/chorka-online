/** Chorka's fee, taken from profit only. A losing month has no fee. */
export const PROFIT_FEE_PERCENT = 20;

/** Splits one month's result on an invested amount. Amounts are in centimes. */
export function splitMonthlyResult(
  investedCentimes: number,
  resultPercent: number,
) {
  const result = Math.round((investedCentimes * resultPercent) / 100);
  const fee = result > 0 ? Math.round((result * PROFIT_FEE_PERCENT) / 100) : 0;
  return { result, fee, investorPart: result - fee };
}
