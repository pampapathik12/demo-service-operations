
/**
 * Number formatting and calculation helpers.
 */

export function clamp(
  value: number,
  minimum: number,
  maximum: number,
): number {
  if (minimum > maximum) {
    throw new RangeError("Minimum cannot be greater than maximum.");
  }

  return Math.min(Math.max(value, minimum), maximum);
}

export function roundTo(
  value: number,
  decimalPlaces = 2,
): number {
  if (!Number.isInteger(decimalPlaces) || decimalPlaces < 0) {
    throw new RangeError("Decimal places must be a non-negative integer.");
  }

  const factor = 10 ** decimalPlaces;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatNumber(
  value: number,
  locale = "en-IN",
  maximumFractionDigits = 2,
): string {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits,
  }).format(value);
}

export function formatPercentage(
  value: number,
  locale = "en-IN",
  fractionDigits = 1,
): string {
  return new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function average(values: number[]): number {
  return values.length === 0 ? 0 : sum(values) / values.length;
}

export function isNumeric(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value)
  );
}
