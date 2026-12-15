import type { AuthSession, AuthUser } from "../../types/auth.types";
import type { AuthIdentityRepository } from "../../repositories/interfaces/auth-identity.repository.interface";
import type { SessionRepository } from "../interfaces/session.repository.interface";
import type { SessionService } from "../interfaces/session.service.interface";

import {
  generateSessionToken,
  hashSessionToken
} from "./session-token";

export class DefaultSessionService implements SessionService {
  constructor(
    private readonly sessionRepository: SessionRepository,
    private readonly identityRepository: AuthIdentityRepository
  ) {}

  /**
   * Creates a session and returns the raw token.
   *
   * The raw token is never persisted.
   * Only its SHA-256 hash is sent to the repository.
   */
  async createSession(
    userId: string,
    expiresAt: Date
  ): Promise<string> {
    if (!userId || userId.trim().length === 0) {
      throw new Error("User ID is required to create a session.");
    }

    if (
      !(expiresAt instanceof Date) ||
      Number.isNaN(expiresAt.getTime()) ||
      expiresAt.getTime() <= Date.now()
    ) {
      throw new Error("Session expiration must be a future date.");
    }

    const identity = await this.identityRepository.findById(userId);

    if (!identity || !identity.isActive) {
      throw new Error("An active user is required to create a session.");
    }

    const rawToken = generateSessionToken();
    const tokenHash = await hashSessionToken(rawToken);

    await this.sessionRepository.create({
      userId,
      tokenHash,
      expiresAt
    });

    return rawToken;
  }

  /**
   * Looks up a session using the hash of the supplied token.
   * Returns null for missing, revoked, expired, or inactive-user sessions.
   */
  async getSession(
    token: string
  ): Promise<AuthSession | null> {
    if (!token || token.trim().length === 0) {
      return null;
    }

    const tokenHash = await hashSessionToken(token);

    const sessionRecord =
      await this.sessionRepository.findByTokenHash(tokenHash);

    if (!sessionRecord) {
      return null;
    }

    if (sessionRecord.revokedAt !== null) {
      return null;
    }

    if (sessionRecord.expiresAt.getTime() <= Date.now()) {
      await this.sessionRepository.revoke(tokenHash, new Date());
      return null;
    }

    const identity = await this.identityRepository.findById(
      sessionRecord.userId
    );

    if (!identity || !identity.isActive) {
      await this.sessionRepository.revoke(tokenHash, new Date());
      return null;
    }

    const identityData = identity.toJSON();

    const user: AuthUser = {
      id: identityData.id,
      email: identityData.email,
      name: identityData.name,
      image: identityData.image,
      emailVerified: identityData.emailVerified,
      roles: [...identityData.roles],
      permissions: [...identityData.permissions],
      isActive: identityData.isActive
    };

    return {
      user,
      expiresAt: sessionRecord.expiresAt
    };
  }

  /**
   * Revokes one session using its raw token.
   * The repository receives only the token hash.
   */
  async revokeSession(token: string): Promise<void> {
    if (!token || token.trim().length === 0) {
      return;
    }

    const tokenHash = await hashSessionToken(token);

    await this.sessionRepository.revoke(
      tokenHash,
      new Date()
    );
  }

  /**
   * Revokes every session belonging to a user.
   */
  async revokeAllSessions(userId: string): Promise<void> {
    if (!userId || userId.trim().length === 0) {
      throw new Error("User ID is required.");
    }

    await this.sessionRepository.revokeAllForUser(
      userId,
      new Date()
    );
  }
}
