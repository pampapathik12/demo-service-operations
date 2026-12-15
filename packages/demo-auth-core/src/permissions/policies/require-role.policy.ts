import type {
  AuthorizationContext,
  AuthorizationResult
} from "../../types/auth.types";

import type { AuthorizationPolicy } from "./authorization-policy.interface";

export class RequireRolePolicy implements AuthorizationPolicy {
  readonly name = "require-role";

  constructor(private readonly roleId: string) {
    if (!roleId.trim()) {
      throw new Error("Role ID is required.");
    }
  }

  evaluate(context: AuthorizationContext): AuthorizationResult {
    const authorized =
      context.user.isActive &&
      context.user.roles.includes(this.roleId);

    return {
      authorized,
      reason: authorized
        ? undefined
        : "The user does not have the required role."
    };
  }
}
