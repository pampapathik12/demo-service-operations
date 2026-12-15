import type { AuthIdentity } from "../../entities";

/**
 * Defines persistence operations for authentication identities.
 *
 * This interface does not depend on Prisma or any database provider.
 */
export interface AuthIdentityRepository {
  findById(id: string): Promise<AuthIdentity | null>;

  findByEmail(email: string): Promise<AuthIdentity | null>;

  existsByEmail(email: string): Promise<boolean>;

  create(identity: AuthIdentity): Promise<AuthIdentity>;

  update(identity: AuthIdentity): Promise<AuthIdentity>;

  delete(id: string): Promise<void>;
}
