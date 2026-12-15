/**
 * Generates a cryptographically secure, URL-safe session token.
 *
 * The raw token is returned to the caller once.
 * Only its hash should be stored in the persistence layer.
 */
export function generateSessionToken(): string {
  const bytes = new Uint8Array(32);

  globalThis.crypto.getRandomValues(bytes);

  const binary = Array.from(bytes)
    .map((byte) => String.fromCharCode(byte))
    .join("");

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

/**
 * Hashes a high-entropy session token using SHA-256.
 *
 * This is for random session tokens, not user passwords.
 */
export async function hashSessionToken(
  token: string
): Promise<string> {
  if (!token || token.trim().length === 0) {
    throw new Error("Session token is required.");
  }

  const encoder = new TextEncoder();
  const tokenBytes = encoder.encode(token);

  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    tokenBytes
  );

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
