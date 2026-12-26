import { expect, test } from "vitest";
import { getInvestorLevel } from "./investor-level.js";

test.each([
  [9_999_99, null],
  [10_000_00, "Basic"],
  [49_999_99, "Basic"],
  [50_000_00, "Active"],
  [149_999_99, "Active"],
  [150_000_00, "Premium"],
])("%i centimes is level %s", (total, level) => {
  expect(getInvestorLevel(total)).toBe(level);
});
