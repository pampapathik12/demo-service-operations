
import {
  generateSecureToken,
  generateUUID,
  hashString,
} from "./crypto.fn";

import type {
  CryptoService,
  GenerateTokenOptions,
  HashOptions,
} from "./crypto.type";

export class DefaultCryptoService implements CryptoService {
  async hash(
    value: string,
    options?: HashOptions,
  ): Promise<string> {
    return hashString(value, options);
  }

  generateToken(options?: GenerateTokenOptions): string {
    return generateSecureToken(options);
  }

  generateUUID(): string {
    return generateUUID();
  }
}

export const cryptoService = new DefaultCryptoService();
