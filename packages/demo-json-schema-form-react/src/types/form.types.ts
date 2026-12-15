import type { ReactNode } from "react";
import type { FieldValues, Mode } from "react-hook-form";

import type { JSONSchema } from "./json-schema.types";
import type { FormValidationError } from "./validation.types";

export interface JSONSchemaFormProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  schema: JSONSchema;

  defaultValues?: TFieldValues;

  onSubmit: (values: TFieldValues) => void | Promise<void>;

  onChange?: (values: Partial<TFieldValues>) => void;

  onValidationError?: (errors: FormValidationError[]) => void;

  mode?: Mode;

  disabled?: boolean;

  readOnly?: boolean;

  className?: string;

  id?: string;

  submitLabel?: string;

  showSubmitButton?: boolean;

  loading?: boolean;

  children?: ReactNode;
}

export interface JSONSchemaFormConfig {
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  showErrors?: boolean;
  showDescriptions?: boolean;
  showRequiredIndicator?: boolean;
  defaultSubmitLabel?: string;
}

export type JSONSchemaFormMode = "create" | "edit" | "view";
