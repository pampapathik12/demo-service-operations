
import { ERROR_CODES, type ErrorCode } from "./codes";

/**
 * Application error with a stable error code and optional details.
 */
export class AppError extends Error {
  public readonly code: ErrorCode | string;

  public readonly statusCode: number;

  public readonly details?: unknown;

  public readonly isOperational: boolean;

  constructor(options: {
    message: string;
    code?: ErrorCode | string;
    statusCode?: number;
    details?: unknown;
    isOperational?: boolean;
    cause?: unknown;
  }) {
    super(options.message, { cause: options.cause });

    this.name = "AppError";
    this.code = options.code ?? ERROR_CODES.INTERNAL_SERVER_ERROR;
    this.statusCode = options.statusCode ?? 500;
    this.details = options.details;
    this.isOperational = options.isOperational ?? true;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Type guard for application errors.
 */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

/**
 * Converts an unknown error into a safe application error.
 */
export function normalizeError(error: unknown): AppError {
  if (isAppError(error)) {
    return error;
  }

  if (error instanceof Error) {
    return new AppError({
      message: error.message || "An unexpected error occurred.",
      code: ERROR_CODES.INTERNAL_SERVER_ERROR,
      statusCode: 500,
      isOperational: false,
      cause: error,
    });
  }

  return new AppError({
    message: "An unexpected error occurred.",
    code: ERROR_CODES.INTERNAL_SERVER_ERROR,
    statusCode: 500,
    isOperational: false,
    details: error,
  });
}
