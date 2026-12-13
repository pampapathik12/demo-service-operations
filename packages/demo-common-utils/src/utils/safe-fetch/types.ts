
export type SafeFetchOptions = Omit<
  RequestInit,
  "signal" | "redirect"
> & {
  /**
   * Maximum time allowed for the request, in milliseconds.
   * Defaults to 10 seconds.
   */
  timeoutMs?: number;

  /**
   * Optional exact hostname allowlist.
   * When supplied, only these hostnames are accepted.
   */
  allowedHosts?: readonly string[];

  /**
   * Caller-provided cancellation signal.
   */
  signal?: AbortSignal;

  /**
   * Redirect handling.
   * Redirects are rejected by default.
   */
  redirect?: "error" | "manual";
};

/**
 * Error raised by safeFetch and safeFetchJson.
 */
export class SafeFetchError extends Error {
  readonly url: string;
  readonly status?: number;

  constructor(
    message: string,
    url: string,
    status?: number,
    options?: ErrorOptions,
  ) {
    super(message, options);

    this.name = "SafeFetchError";
    this.url = url;
    this.status = status;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
