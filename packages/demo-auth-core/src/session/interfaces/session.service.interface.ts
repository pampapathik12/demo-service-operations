import type { AuthSession } from "../../types/auth.types";

export interface SessionService {
  createSession(
    userId: string,
    expiresAt: Date
  ): Promise<string>;

  getSession(
    token: string
  ): Promise<AuthSession | null>;

  revokeSession(token: string): Promise<void>;

  revokeAllSessions(userId: string): Promise<void>;
}

export interface SessionValidationResult {
  isValid: boolean;
  session: AuthSession | null;
}
