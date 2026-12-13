
/**
 * General-purpose helper functions.
 */

export function sleep(milliseconds: number): Promise<void> {
  if (milliseconds < 0) {
    throw new RangeError("Sleep duration cannot be negative.");
  }

  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

export function noop(): void {
  // Intentionally empty.
}

export function assertDefined<T>(
  value: T | null | undefined,
  message = "Expected a defined value.",
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(message);
  }
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "string") {
    return error;
  }

  return "An unexpected error occurred.";
}
