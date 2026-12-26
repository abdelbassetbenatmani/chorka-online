import { expect, test } from "vitest";
import { splitMonthlyResult } from "./monthly-result.js";

test("a profit pays the fee first", () => {
  expect(splitMonthlyResult(50_000_00, 2)).toEqual({
    result: 1_000_00,
    fee: 200_00,
    investorPart: 800_00,
  });
});

test("a loss has no fee", () => {
  expect(splitMonthlyResult(50_000_00, -2)).toEqual({
    result: -1_000_00,
    fee: 0,
    investorPart: -1_000_00,
  });
});

test("amounts stay whole centimes and add up", () => {
  const { result, fee, investorPart } = splitMonthlyResult(10_000_01, 0.5);
  expect([result, fee, investorPart].every(Number.isInteger)).toBe(true);
  expect(fee + investorPart).toBe(result);
});
