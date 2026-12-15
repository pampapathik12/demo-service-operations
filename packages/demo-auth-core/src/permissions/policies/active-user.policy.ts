import type {
  AuthorizationContext,
  AuthorizationResult
} from "../../types/auth.types";

import type { AuthorizationPolicy } from "./authorization-policy.interface";

export class ActiveUserPolicy implements AuthorizationPolicy {
  readonly name = "active-user";

  evaluate(context: AuthorizationContext): AuthorizationResult {
    const authorized = context.user.isActive;

    return {
      authorized,
      reason: authorized
        ? undefined
        : "The user account is inactive."
    };
  }
}
