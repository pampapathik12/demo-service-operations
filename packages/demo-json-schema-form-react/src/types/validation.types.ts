export interface FormValidationError {
  path: string;
  field?: string;
  keyword: string;
  message: string;
  params?: Record<string, unknown>;
}

export interface FormValidationResult {
  valid: boolean;
  errors: FormValidationError[];
}

export type FormValidationErrors = Record<string, FormValidationError[]>;
