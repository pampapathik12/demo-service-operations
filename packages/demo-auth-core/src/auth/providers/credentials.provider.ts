import Credentials from "next-auth/providers/credentials";

import { loginAuthUserSchema } from "../../schemas";
import type { AuthenticatedUser } from "../../types";

export interface CredentialsInput {
  email: string;
  password: string;
}

export type CredentialsAuthenticator = (
  credentials: CredentialsInput
) => Promise<AuthenticatedUser | null>;

/**
 * Creates an Auth.js Credentials provider.
 *
 * The application supplies the authentication function.
 * This keeps database access and application-specific logic
 * outside the reusable authentication package.
 */
export function createCredentialsProvider(
  authenticate: CredentialsAuthenticator
) {
  return Credentials({
    id: "credentials",
    name: "Email and Password",

    credentials: {
      email: {
        label: "Email",
        type: "email",
        placeholder: "user@example.com"
      },
      password: {
        label: "Password",
        type: "password"
      }
    },

    async authorize(credentials) {
      const validationResult =
        loginAuthUserSchema.safeParse(credentials);

      if (!validationResult.success) {
        return null;
      }

      const authenticatedUser = await authenticate(
        validationResult.data
      );

      if (!authenticatedUser || !authenticatedUser.isActive) {
        return null;
      }

      return {
        id: authenticatedUser.id,
        email: authenticatedUser.email,
        name: authenticatedUser.name,
        roles: authenticatedUser.roles,
        permissions: authenticatedUser.permissions,
        isActive: authenticatedUser.isActive
      };
    }
  });
}


