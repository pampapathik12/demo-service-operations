import Google from "next-auth/providers/google";

export interface GoogleProviderOptions {
  clientId: string;
  clientSecret: string;
}

/**
 * Creates a reusable Auth.js Google OAuth provider.
 *
 * The consuming application supplies its Google credentials.
 */
export function createGoogleProvider(
  options: GoogleProviderOptions
) {
  return Google({
    clientId: options.clientId,
    clientSecret: options.clientSecret
  });
}
