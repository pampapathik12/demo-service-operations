export function truncateText(
  value: string,
  maximumLength: number,
  suffix = "…",
): string {
  if (maximumLength < 0) {
    throw new RangeError("maximumLength must be zero or greater.");
  }

  if (value.length <= maximumLength) return value;

  if (maximumLength <= suffix.length) {
    return suffix.slice(0, maximumLength);
  }

  return value.slice(0, maximumLength - suffix.length).trimEnd() + suffix;
}

export function capitalize(value: string): string {
  if (!value) return value;

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function toTitleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => capitalize(word.toLowerCase()))
    .join(" ");
}
