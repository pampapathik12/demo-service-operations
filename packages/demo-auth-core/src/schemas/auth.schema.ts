import { z } from "zod";

/**
 * Common email validation.
 */
export const emailSchema = z
  .string()
  .trim()
  .email("Please provide a valid email address.")
  .max(254, "Email address is too long.")
  .transform((email) => email.toLowerCase());

/**
 * Password used during registration.
 *
 * This is a baseline password policy. The application can enforce
 * stronger organization-specific policies when needed.
 */
export const passwordSchema = z
  .string()
  .min(12, "Password must contain at least 12 characters.")
  .max(128, "Password cannot exceed 128 characters.");

/**
 * User registration validation.
 */
export const registerAuthUserSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),

  email: emailSchema,

  password: passwordSchema
});

/**
 * Login validation.
 *
 * Do not apply registration password rules here because existing
 * accounts may have passwords created under an older policy.
 */
export const loginAuthUserSchema = z.object({
  email: emailSchema,

  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Password is too long.")
});

/**
 * Password change validation.
 */
export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required."),

    newPassword: passwordSchema,

    confirmPassword: z
      .string()
      .min(1, "Please confirm your new password.")
  })
  .refine(
    (data) => data.newPassword === data.confirmPassword,
    {
      message: "Passwords do not match.",
      path: ["confirmPassword"]
    }
  )
  .refine(
    (data) => data.currentPassword !== data.newPassword,
    {
      message: "New password must differ from the current password.",
      path: ["newPassword"]
    }
  );

export type RegisterAuthUserSchema = z.infer<
  typeof registerAuthUserSchema
>;

export type LoginAuthUserSchema = z.infer<
  typeof loginAuthUserSchema
>;

export type ChangePasswordSchema = z.infer<
  typeof changePasswordSchema
>;
