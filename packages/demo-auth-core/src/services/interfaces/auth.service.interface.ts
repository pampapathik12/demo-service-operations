import type {
  AuthenticatedUser,
  AuthTokenClaims
} from "../../types";

/**
 * Credentials submitted during authentication.
 */
export interface AuthCredentials {
  email: string;
  password: string;
}

/**
 * Data required to register a new identity.
 */
export interface RegisterAuthUserInput {
  email: string;
  password: string;
  name: string;
}

/**
 * Result returned after successful authentication.
 */
export interface AuthResult {
  user: AuthenticatedUser;
  accessToken?: string;
  refreshToken?: string;
}

/**
 * Defines authentication business operations.
 *
 * This interface does not depend on Next.js, Auth.js, or Prisma.
 */
export interface AuthService {
  authenticate(
    credentials: AuthCredentials
  ): Promise<AuthResult>;

  register(
    input: RegisterAuthUserInput
  ): Promise<AuthenticatedUser>;

  getAuthenticatedUser(
    userId: string
  ): Promise<AuthenticatedUser | null>;

  validateToken(
    token: string
  ): Promise<AuthTokenClaims | null>;

  revokeSession(
    userId: string
  ): Promise<void>;
}
