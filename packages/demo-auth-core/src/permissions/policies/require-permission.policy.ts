import type {
  AuthorizationContext,
  AuthorizationResult
} from "../../types/auth.types";

import type { AuthorizationPolicy } from "./authorization-policy.interface";

export class RequirePermissionPolicy implements AuthorizationPolicy {
  readonly name = "require-permission";

  constructor(private readonly permissionId: string) {
    if (!permissionId.trim()) {
      throw new Error("Permission ID is required.");
    }
  }

  evaluate(context: AuthorizationContext): AuthorizationResult {
    const authorized =
      context.user.isActive &&
      context.user.permissions.includes(this.permissionId);

    return {
      authorized,
      reason: authorized
        ? undefined
        : "The user does not have the required permission."
    };
  }
}
