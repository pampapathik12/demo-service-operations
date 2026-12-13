
import type {
  GenerateTokenOptions,
  HashOptions,
} from "./crypto.type";

const DEFAULT_HASH_ALGORITHM = "SHA-256";

function getCrypto(): Crypto {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Web Crypto API is not available in this environment.");
  }

  return globalThis.crypto;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function hashString(
  value: string,
  options: HashOptions = {},
): Promise<string> {
  const cryptoApi = getCrypto();
  const algorithm = options.algorithm ?? DEFAULT_HASH_ALGORITHM;

  const encodedValue = new TextEncoder().encode(value);
  const digest = await cryptoApi.subtle.digest(algorithm, encodedValue);

  return bytesToHex(new Uint8Array(digest));
}

export function generateSecureToken(
  options: GenerateTokenOptions = {},
): string {
  const length = options.length ?? 32;

  if (!Number.isInteger(length) || length < 16 || length > 256) {
    throw new RangeError("Token length must be between 16 and 256 bytes.");
  }

  const bytes = new Uint8Array(length);
  getCrypto().getRandomValues(bytes);

  return bytesToHex(bytes);
}

export function generateUUID(): string {
  return getCrypto().randomUUID();
}
