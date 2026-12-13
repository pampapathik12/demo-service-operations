
/**
 * Domain and URL helper functions.
 */

export function normalizeDomain(domain: string): string {
  return domain.trim().toLowerCase().replace(/^www\./, "");
}

export function isValidDomain(domain: string): boolean {
  const normalized = normalizeDomain(domain);

  if (normalized.length > 253) {
    return false;
  }

  const domainPattern =
    /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

  return domainPattern.test(normalized);
}

export function getDomainFromUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return normalizeDomain(url.hostname);
  } catch {
    return null;
  }
}

export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function removeTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export function joinUrl(...parts: string[]): string {
  return parts
    .filter(Boolean)
    .map((part, index) => {
      if (index === 0) {
        return part.replace(/\/+$/, "");
      }

      return part.replace(/^\/+|\/+$/g, "");
    })
    .join("/");
}
