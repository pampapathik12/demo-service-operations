
import pino, { type Logger } from "pino";

import type { AppLoggerOptions } from "./logger.types";

/**
 * Default sensitive fields excluded from log output.
 *
 * Add application-specific sensitive paths when needed.
 */
export const DEFAULT_REDACT_PATHS = [
  "password",
  "*.password",
  "token",
  "*.token",
  "accessToken",
  "*.accessToken",
  "refreshToken",
  "*.refreshToken",
  "authorization",
  "*.authorization",
  "headers.authorization",
  "headers.cookie",
  "cookie",
  "secret",
  "*.secret",
  "apiKey",
  "*.apiKey",
  "clientSecret",
  "*.clientSecret",
];

const DEFAULT_LOGGER_OPTIONS: AppLoggerOptions = {
  name: "demo-service-operations",
  level: "info",
  enabled: true,
};

/**
 * Creates a configured Pino logger.
 */
export function createLogger(
  options: AppLoggerOptions = {},
): Logger {
  const configuration = {
    ...DEFAULT_LOGGER_OPTIONS,
    ...options,
  };

  return pino({
    name: configuration.name,
    level: configuration.level,
    enabled: configuration.enabled,
    base: configuration.base,
    redact: {
      paths: configuration.redact ?? DEFAULT_REDACT_PATHS,
      censor: "[REDACTED]",
    },
  });
}

/**
 * Default server-side application logger.
 */
let defaultLogger: Logger = createLogger();

/**
 * Returns the current default logger.
 */
export function getLogger(): Logger {
  return defaultLogger;
}

/**
 * Replaces the default logger.
 *
 * Useful when the application needs to configure
 * its logger during startup.
 */
export function setLogger(logger: Logger): void {
  defaultLogger = logger;
}
