
/**
 * Array helper functions.
 */

export function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

export function uniqueBy<T, K extends string | number>(
  items: T[],
  getKey: (item: T) => K,
): T[] {
  const seen = new Set<K>();

  return items.filter((item) => {
    const key = getKey(item);

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

export function chunk<T>(items: T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError("Chunk size must be a positive integer.");
  }

  const result: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    result.push(items.slice(index, index + size));
  }

  return result;
}

export function compact<T>(
  items: Array<T | null | undefined | false | 0 | "">,
): T[] {
  return items.filter(Boolean) as T[];
}

export function isEmptyArray(value: unknown): value is [] {
  return Array.isArray(value) && value.length === 0;
}

export function difference<T>(first: T[], second: T[]): T[] {
  const secondSet = new Set(second);
  return first.filter((item) => !secondSet.has(item));
}

export function intersection<T>(first: T[], second: T[]): T[] {
  const secondSet = new Set(second);
  return unique(first.filter((item) => secondSet.has(item)));
}
