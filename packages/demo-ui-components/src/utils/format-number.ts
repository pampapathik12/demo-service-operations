export function formatNumber(
  value: number,
  locale = "en-IN",
  options?: Intl.NumberFormatOptions,
): string {
  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatCurrency(
  value: number,
  currency = "INR",
  locale = "en-IN",
): string {
  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatCompactNumber(
  value: number,
  locale = "en-IN",
): string {
  if (!Number.isFinite(value)) return "—";

  return new Intl.NumberFormat(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
