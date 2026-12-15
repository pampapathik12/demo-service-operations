export interface SessionRecord {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: Date;
  createdAt: Date;
  revokedAt: Date | null;
}

export interface CreateSessionInput {
  userId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface SessionRepository {
  create(input: CreateSessionInput): Promise<SessionRecord>;

  findByTokenHash(
    tokenHash: string
  ): Promise<SessionRecord | null>;

  revoke(
    tokenHash: string,
    revokedAt: Date
  ): Promise<void>;

  revokeAllForUser(
    userId: string,
    revokedAt: Date
  ): Promise<void>;
}
