import type {
  AuthorizationContext,
  AuthorizationResult
} from "../../types";

/**
 * Defines a reusable authorization policy.
 */
export interface AuthorizationPolicy {
  readonly name: string;

  evaluate(
    context: AuthorizationContext
  ): AuthorizationResult | Promise<AuthorizationResult>;
}

/**
 * Defines the contract for checking permissions.
 */
export interface AuthorizationService {
  hasPermission(
    context: AuthorizationContext,
    permissionId: string
  ): Promise<boolean>;

  hasRole(
    context: AuthorizationContext,
    roleId: string
  ): Promise<boolean>;

  authorize(
    context: AuthorizationContext
  ): Promise<AuthorizationResult>;
}
