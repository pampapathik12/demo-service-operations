import type {
  AuthorizationContext,
  AuthorizationResult
} from "../types/auth.types";

import type {
  AuthorizationPolicy,
  AuthorizationService
} from "./policies/authorization-policy.interface";

export class DefaultAuthorizationService
  implements AuthorizationService
{
  constructor(
    private readonly policies: AuthorizationPolicy[] = []
  ) {}

  async hasRole(
    context: AuthorizationContext,
    roleId: string
  ): Promise<boolean> {
    if (!context.user.isActive || !roleId) {
      return false;
    }

    return context.user.roles.includes(roleId);
  }

  async hasPermission(
    context: AuthorizationContext,
    permissionId: string
  ): Promise<boolean> {
    if (!context.user.isActive || !permissionId) {
      return false;
    }

    return context.user.permissions.includes(permissionId);
  }

  async authorize(
    context: AuthorizationContext
  ): Promise<AuthorizationResult> {
    if (!context.user.isActive) {
      return {
        authorized: false,
        reason: "The user account is inactive."
      };
    }

    if (!context.action) {
      return {
        authorized: false,
        reason: "An action is required."
      };
    }

    const hasRequiredPermission = await this.hasPermission(
      context,
      context.action
    );

    if (!hasRequiredPermission) {
      return {
        authorized: false,
        reason: "The user does not have the required permission."
      };
    }

    for (const policy of this.policies) {
      const result = await policy.evaluate(context);

      if (!result.authorized) {
        return result;
      }
    }

    return { authorized: true };
  }
}
