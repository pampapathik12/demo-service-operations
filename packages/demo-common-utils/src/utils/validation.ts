
import { z } from "zod";

/**
 * Common validation schemas.
 */

export const emailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address.");

export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number is too short.")
  .max(20, "Phone number is too long.");

export const requiredStringSchema = z
  .string()
  .trim()
  .min(1, "This field is required.");

export const positiveNumberSchema = z
  .number()
  .positive("Value must be greater than zero.");

export function validateWithSchema<T>(
  schema: z.ZodType<T>,
  value: unknown,
) {
  return schema.safeParse(value);
}

export function isValidEmail(value: string): boolean {
  return emailSchema.safeParse(value).success;
}

export function isValidPhone(value: string): boolean {
  return phoneSchema.safeParse(value).success;
}
