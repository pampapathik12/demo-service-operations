/**
 * Shared authentication and identity types.
 *
 * These types are framework-independent.
 * They do not depend on Next.js, Auth.js, or Prisma.
 */

export type UserId = string;

export type RoleId = string;

export type PermissionId = string;

export type AuthProviderId = string;

/**
 * Represents a user identity available to the authentication system.
 */
export interface AuthUser {
  id: UserId;
  email: string;
  name: string | null;
  image?: string | null;
  emailVerified?: Date | null;
  roles: readonly RoleId[];
  permissions: readonly PermissionId[];
  isActive: boolean;
}

/**
 * Represents the authenticated user's session information.
 */
export interface AuthSession {
  user: AuthUser;
  expiresAt: Date;
}

/**
 * Represents the identity information exposed to application code
 * after successful authentication.
 */
export interface AuthenticatedUser {
  id: UserId;
  email: string;
  name: string | null;
  roles: readonly RoleId[];
  permissions: readonly PermissionId[];
  isActive: boolean;
}

/**
 * Represents the standard claims used by the authentication token.
 */
export interface AuthTokenClaims {
  sub: UserId;
  email: string;
  roles: readonly RoleId[];
  permissions: readonly PermissionId[];
  iat?: number;
  exp?: number;
  iss?: string;
  aud?: string | string[];
}

/**
 * Describes the context used when evaluating an authorization rule.
 */
export interface AuthorizationContext {
  user: AuthenticatedUser;
  resource?: string;
  resourceId?: string;
  action?: string;
}

/**
 * Describes the result of an authorization decision.
 */
export interface AuthorizationResult {
  authorized: boolean;
  reason?: string;
}
