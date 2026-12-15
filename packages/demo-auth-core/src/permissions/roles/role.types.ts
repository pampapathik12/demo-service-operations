import type { PermissionId, RoleId } from "../../types";

/**
 * Represents a permission that can be assigned to a role.
 */
export interface AuthPermission {
  id: PermissionId;
  name: string;
  description?: string;
  resource: string;
  action: string;
}

/**
 * Represents a role in the authorization system.
 */
export interface AuthRole {
  id: RoleId;
  name: string;
  description?: string;
  permissions: readonly PermissionId[];
  isSystemRole: boolean;
}

/**
 * Defines the standard roles used by the Service Operations Dashboard.
 */
export const SYSTEM_ROLES = {
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  TECHNICIAN: "TECHNICIAN",
  CUSTOMER: "CUSTOMER"
} as const;

export type SystemRole =
  (typeof SYSTEM_ROLES)[keyof typeof SYSTEM_ROLES];
