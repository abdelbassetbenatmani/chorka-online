/** Money is always a whole number of centimes: 1 DZD = 100 centimes. */
export function formatDzd(
  centimes: number,
  locale = "fr-DZ",
  signDisplay: "auto" | "exceptZero" = "auto",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "DZD",
    trailingZeroDisplay: "stripIfInteger",
    signDisplay,
  }).format(centimes / 100);
}
