import type {
  AuthProviderId,
  PermissionId,
  RoleId,
  UserId
} from "../types";

/**
 * Represents a user's identity within the authentication domain.
 */
export interface AuthIdentityProps {
  id: UserId;
  email: string;
  name: string | null;
  image?: string | null;
  emailVerified?: Date | null;
  roles: readonly RoleId[];
  permissions: readonly PermissionId[];
  providers: readonly AuthProviderId[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Domain entity for authentication identity.
 */
export class AuthIdentity {
  private constructor(
    private readonly props: AuthIdentityProps
  ) {}

  static create(props: AuthIdentityProps): AuthIdentity {
    const email = props.email.trim().toLowerCase();

    if (!props.id.trim()) {
      throw new Error("Identity ID is required.");
    }

    if (!email || !email.includes("@")) {
      throw new Error("A valid email address is required.");
    }

    if (props.updatedAt < props.createdAt) {
      throw new Error("Updated date cannot be earlier than created date.");
    }

    return new AuthIdentity({
      ...props,
      email
    });
  }

  get id(): UserId {
    return this.props.id;
  }

  get email(): string {
    return this.props.email;
  }

  get name(): string | null {
    return this.props.name;
  }

  get roles(): readonly RoleId[] {
    return this.props.roles;
  }

  get permissions(): readonly PermissionId[] {
    return this.props.permissions;
  }

  get providers(): readonly AuthProviderId[] {
    return this.props.providers;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  hasRole(roleId: RoleId): boolean {
    return this.props.roles.includes(roleId);
  }

  hasPermission(permissionId: PermissionId): boolean {
    return this.props.permissions.includes(permissionId);
  }

  isLinkedToProvider(providerId: AuthProviderId): boolean {
    return this.props.providers.includes(providerId);
  }

  toJSON(): AuthIdentityProps {
    return {
      ...this.props,
      roles: [...this.props.roles],
      permissions: [...this.props.permissions],
      providers: [...this.props.providers]
    };
  }
}
