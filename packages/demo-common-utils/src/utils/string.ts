
/**
 * String formatting and transformation helpers.
 */

export function capitalize(value: string): string {
  if (!value) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function toTitleCase(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function toCamelCase(value: string): string {
  return value
    .replace(/[-_\s]+(.)?/g, (_, character: string | undefined) =>
      character ? character.toUpperCase() : "",
    )
    .replace(/^[A-Z]/, (character) => character.toLowerCase());
}

export function toKebabCase(value: string): string {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase()
    .replace(/^-+|-+$/g, "");
}

export function truncate(
  value: string,
  maximumLength: number,
  suffix = "...",
): string {
  if (maximumLength < 0) {
    throw new RangeError("Maximum length cannot be negative.");
  }

  if (value.length <= maximumLength) {
    return value;
  }

  if (maximumLength <= suffix.length) {
    return suffix.slice(0, maximumLength);
  }

  return value.slice(0, maximumLength - suffix.length) + suffix;
}

export function isBlank(value: string | null | undefined): boolean {
  return value == null || value.trim().length === 0;
}

export function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, "");
}
