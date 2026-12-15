/**
 * Authentication-related constants.
 */

/**
 * Authentication token types.
 */
export const AUTH_TOKEN_TYPES = {
  ACCESS: "access",
  REFRESH: "refresh",
  SESSION: "session"
} as const;

/**
 * Default session configuration.
 */
export const AUTH_SESSION_DEFAULTS = {
  ACCESS_TOKEN_TTL_SECONDS: 15 * 60,
  REFRESH_TOKEN_TTL_SECONDS: 7 * 24 * 60 * 60,
  SESSION_TTL_SECONDS: 7 * 24 * 60 * 60
} as const;

/**
 * Authentication-related error codes.
 */
export const AUTH_ERROR_CODES = {
  INVALID_CREDENTIALS: "AUTH_INVALID_CREDENTIALS",
  USER_NOT_FOUND: "AUTH_USER_NOT_FOUND",
  USER_INACTIVE: "AUTH_USER_INACTIVE",
  EMAIL_ALREADY_EXISTS: "AUTH_EMAIL_ALREADY_EXISTS",
  INVALID_TOKEN: "AUTH_INVALID_TOKEN",
  TOKEN_EXPIRED: "AUTH_TOKEN_EXPIRED",
  SESSION_NOT_FOUND: "AUTH_SESSION_NOT_FOUND",
  SESSION_REVOKED: "AUTH_SESSION_REVOKED",
  SESSION_EXPIRED: "AUTH_SESSION_EXPIRED",
  PERMISSION_DENIED: "AUTH_PERMISSION_DENIED",
  VALIDATION_FAILED: "AUTH_VALIDATION_FAILED"
} as const;

/**
 * Authentication provider identifiers.
 */
export const AUTH_PROVIDER_TYPES = {
  CREDENTIALS: "credentials",
  GOOGLE: "google",
  GITHUB: "github"
} as const;
