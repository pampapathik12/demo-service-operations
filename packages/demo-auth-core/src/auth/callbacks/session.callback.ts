import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";

interface AuthJsToken extends JWT {
  roles?: string[];
  permissions?: string[];
  isActive?: boolean;
}

interface AuthJsSessionUser {
  id?: string;
  roles?: string[];
  permissions?: string[];
  isActive?: boolean;
}

/**
 * Copies selected JWT claims into the client-visible Auth.js session.
 *
 * Session data is useful for UI rendering, but must never be treated
 * as the authority for server-side access control.
 */
export async function sessionCallback({
  session,
  token
}: {
  session: Session;
  token: JWT;
}): Promise<Session> {
  const authToken = token as AuthJsToken;

  if (session.user) {
    const sessionUser = session.user as typeof session.user &
      AuthJsSessionUser;

    sessionUser.id = authToken.sub;
    sessionUser.roles = [...(authToken.roles ?? [])];
    sessionUser.permissions = [
      ...(authToken.permissions ?? [])
    ];
    sessionUser.isActive = authToken.isActive === true;
  }

  return session;
}
