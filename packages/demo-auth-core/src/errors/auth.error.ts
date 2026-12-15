import { AUTH_ERROR_CODES } from "../constants";

/**
 * Base authentication error.
 */
export class AuthError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number = 401,
    options?: ErrorOptions
  ) {
    super(message, options);

    this.name = new.target.name;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Raised when supplied credentials are invalid.
 */
export class InvalidCredentialsError extends AuthError {
  constructor() {
    super(
      "Invalid email or password.",
      AUTH_ERROR_CODES.INVALID_CREDENTIALS,
      401
    );
  }
}

/**
 * Raised when an identity cannot be found.
 */
export class UserNotFoundError extends AuthError {
  constructor() {
    super(
      "User account was not found.",
      AUTH_ERROR_CODES.USER_NOT_FOUND,
      404
    );
  }
}

/**
 * Raised when a user account is inactive.
 */
export class InactiveUserError extends AuthError {
  constructor() {
    super(
      "This user account is inactive.",
      AUTH_ERROR_CODES.USER_INACTIVE,
      403
    );
  }
}

/**
 * Raised when an email address is already registered.
 */
export class EmailAlreadyExistsError extends AuthError {
  constructor() {
    super(
      "An account with this email address already exists.",
      AUTH_ERROR_CODES.EMAIL_ALREADY_EXISTS,
      409
    );
  }
}

/**
 * Raised when an authentication token is invalid.
 */
export class InvalidTokenError extends AuthError {
  constructor() {
    super(
      "The authentication token is invalid.",
      AUTH_ERROR_CODES.INVALID_TOKEN,
      401
    );
  }
}

/**
 * Raised when an authentication token has expired.
 */
export class TokenExpiredError extends AuthError {
  constructor() {
    super(
      "The authentication token has expired.",
      AUTH_ERROR_CODES.TOKEN_EXPIRED,
      401
    );
  }
}

/**
 * Raised when an authentication session cannot be found.
 */
export class SessionNotFoundError extends AuthError {
  constructor() {
    super(
      "Authentication session was not found.",
      AUTH_ERROR_CODES.SESSION_NOT_FOUND,
      401
    );
  }
}

/**
 * Raised when an authorization check fails.
 */
export class PermissionDeniedError extends AuthError {
  constructor() {
    super(
      "You do not have permission to perform this action.",
      AUTH_ERROR_CODES.PERMISSION_DENIED,
      403
    );
  }
}

/**
 * Raised when authentication input fails validation.
 */
export class AuthValidationError extends AuthError {
  constructor(message: string) {
    super(
      message,
      AUTH_ERROR_CODES.VALIDATION_FAILED,
      400
    );
  }
}
