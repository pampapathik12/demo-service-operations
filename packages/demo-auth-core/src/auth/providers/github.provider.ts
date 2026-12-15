import GitHub from "next-auth/providers/github";

export interface GitHubProviderOptions {
  clientId: string;
  clientSecret: string;
}

/**
 * Creates a reusable Auth.js GitHub OAuth provider.
 *
 * The consuming application supplies its GitHub credentials.
 * This package does not read environment variables or store secrets.
 */
export function createGitHubProvider(
  options: GitHubProviderOptions
) {
  return GitHub({
    clientId: options.clientId,
    clientSecret: options.clientSecret
  });
}
