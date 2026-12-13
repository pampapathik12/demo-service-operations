
export interface CryptoServiceOptions {
  algorithm?: AlgorithmIdentifier;
}

export interface HashOptions {
  algorithm?: AlgorithmIdentifier;
}

export interface GenerateTokenOptions {
  length?: number;
}

export interface CryptoService {
  hash(value: string, options?: HashOptions): Promise<string>;
  generateToken(options?: GenerateTokenOptions): string;
  generateUUID(): string;
}
