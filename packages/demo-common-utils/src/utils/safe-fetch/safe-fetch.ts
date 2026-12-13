
import {
  SafeFetchError,
  type SafeFetchOptions,
} from "./types";

const DEFAULT_TIMEOUT_MS = 10_000;
const MAX_TIMEOUT_MS = 120_000;

function getSafeUrl(url: string | URL): URL {
  let parsedUrl: URL;

  try {
    parsedUrl = new URL(url);
  } catch (error) {
    throw new SafeFetchError(
      "A valid absolute URL is required.",
      "invalid-url",
      undefined,
      { cause: error },
    );
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    throw new SafeFetchError(
      "Only HTTP and HTTPS URLs are supported.",
      parsedUrl.origin,
    );
  }

  if (parsedUrl.username || parsedUrl.password) {
    throw new SafeFetchError(
      "URLs containing credentials are not allowed.",
      parsedUrl.origin,
    );
  }

  validateHostname(parsedUrl.hostname, parsedUrl.origin);

  return parsedUrl;
}

function validateHostname(
  hostname: string,
  safeUrl: string,
): void {
  const host = hostname
    .toLowerCase()
    .replace(/^\[|\]$/g, "");

  const blockedHostnames = [
    "localhost",
    "localhost.localdomain",
    "metadata.google.internal",
  ];

  if (
    blockedHostnames.includes(host) ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".home.arpa")
  ) {
    throw new SafeFetchError(
      "Requests to local or internal hostnames are not allowed.",
      safeUrl,
    );
  }

  if (isPrivateIPv4(host) || isPrivateIPv6(host)) {
    throw new SafeFetchError(
      "Requests to private or reserved IP addresses are not allowed.",
      safeUrl,
    );
  }
}

function isPrivateIPv4(host: string): boolean {
  const parts = host.split(".");

  if (
    parts.length !== 4 ||
    parts.some(
      (part) =>
        !/^\d{1,3}$/.test(part) ||
        Number(part) > 255,
    )
  ) {
    return false;
  }

  const [a, b] = parts.map(Number);

  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    a >= 224 ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 100 && b >= 64 && b <= 127)
  );
}

function isPrivateIPv6(host: string): boolean {
  if (!host.includes(":")) {
    return false;
  }

  const normalized = host.toLowerCase();

  return (
    normalized === "::" ||
    normalized === "::1" ||
    normalized.startsWith("fc") ||
    normalized.startsWith("fd") ||
    /^fe[89ab]/.test(normalized) ||
    normalized.startsWith("::ffff:") 
  );
}

function validateAllowedHost(
  hostname: string,
  allowedHosts?: readonly string[],
  safeUrl?: string,
): void {
  if (!allowedHosts) {
    return;
  }

  const normalizedAllowedHosts = allowedHosts.map(
    (host) => host.toLowerCase(),
  );

  if (!normalizedAllowedHosts.includes(hostname.toLowerCase())) {
    throw new SafeFetchError(
      "The requested hostname is not in the allowed host list.",
      safeUrl ?? hostname,
    );
  }
}

function getTimeout(timeoutMs?: number): number {
  const timeout = timeoutMs ?? DEFAULT_TIMEOUT_MS;

  if (
    !Number.isInteger(timeout) ||
    timeout < 1 ||
    timeout > MAX_TIMEOUT_MS
  ) {
    throw new SafeFetchError(
      `timeoutMs must be between 1 and ${MAX_TIMEOUT_MS}.`,
      "request",
    );
  }

  return timeout;
}

function createSafeRequestUrl(url: URL): string {
  // Exclude query strings and fragments to avoid leaking
  // tokens or other sensitive values through error messages.
  return `${url.origin}${url.pathname}`;
}

/**
 * Makes a validated HTTP request.
 *
 * Returns the standard Fetch API Response.
 */
export async function safeFetch(
  input: string | URL,
  options: SafeFetchOptions = {},
): Promise<Response> {
  const parsedUrl = getSafeUrl(input);
  const safeUrl = createSafeRequestUrl(parsedUrl);

  validateAllowedHost(
    parsedUrl.hostname,
    options.allowedHosts,
    safeUrl,
  );

  const timeoutMs = getTimeout(options.timeoutMs);

  const {
    timeoutMs: _timeoutMs,
    allowedHosts: _allowedHosts,
    signal: callerSignal,
    redirect = "error",
    ...requestOptions
  } = options;

  const timeoutSignal = AbortSignal.timeout(timeoutMs);

  const signal = callerSignal
    ? AbortSignal.any([callerSignal, timeoutSignal])
    : timeoutSignal;

  let response: Response;

  try {
    response = await fetch(parsedUrl, {
      ...requestOptions,
      redirect,
      signal,
    });
  } catch (error) {
    if (timeoutSignal.aborted) {
      throw new SafeFetchError(
        "The HTTP request timed out.",
        safeUrl,
        undefined,
        { cause: error },
      );
    }

    if (callerSignal?.aborted) {
      throw new SafeFetchError(
        "The HTTP request was cancelled.",
        safeUrl,
        undefined,
        { cause: error },
      );
    }

    throw new SafeFetchError(
      "The HTTP request failed.",
      safeUrl,
      undefined,
      { cause: error },
    );
  }

  if (!response.ok) {
    throw new SafeFetchError(
      `HTTP request failed with status ${response.status}.`,
      safeUrl,
      response.status,
    );
  }

  return response;
}

/**
 * Makes an HTTP request and parses its JSON response.
 */
export async function safeFetchJson<T>(
  input: string | URL,
  options: SafeFetchOptions = {},
): Promise<T> {
  const response = await safeFetch(input, options);

  try {
    return (await response.json()) as T;
  } catch (error) {
    throw new SafeFetchError(
      "The HTTP response contained invalid JSON.",
      createSafeRequestUrl(getSafeUrl(input)),
      response.status,
      { cause: error },
    );
  }
}
