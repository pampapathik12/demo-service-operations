import type { User } from "next-auth";
import type { JWT } from "next-auth/jwt";

interface AuthJsUser extends User {
  roles?: readonly string[];
  permissions?: readonly string[];
  isActive?: boolean;
}

interface AuthJsToken extends JWT {
  roles?: string[];
  permissions?: string[];
  isActive?: boolean;
}

/**
 * Copies authenticated identity attributes into the Auth.js JWT.
 *
 * The user object is available when authentication first succeeds.
 * On subsequent requests, the existing token is returned unchanged.
 */
export async function jwtCallback({
  token,
  user
}: {
  token: JWT;
  user?: User;
}): Promise<JWT> {
  if (!user) {
    return token;
  }

  const authenticatedUser = user as AuthJsUser;
  const authToken = token as AuthJsToken;

  authToken.sub = authenticatedUser.id;
  authToken.roles = [...(authenticatedUser.roles ?? [])];
  authToken.permissions = [
    ...(authenticatedUser.permissions ?? [])
  ];
  authToken.isActive = authenticatedUser.isActive === true;

  return authToken;
}
