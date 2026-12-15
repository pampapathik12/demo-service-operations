import type { ComponentType, ReactNode } from "react";

import type { JSONSchema } from "./json-schema.types";

export type JSONSchemaFieldType =
  | "text"
  | "textarea"
  | "number"
  | "integer"
  | "checkbox"
  | "select"
  | "radio"
  | "date"
  | "email"
  | "password"
  | "hidden"
  | "object"
  | "array"
  | "custom";

export interface JSONSchemaVisibilityCondition {
  field: string;
  equals?: unknown;
  notEquals?: unknown;
  in?: readonly unknown[];
  exists?: boolean;
}

export interface JSONSchemaFieldProps {
  name: string;
  schema: JSONSchema;
  value?: unknown;
  formValues?: unknown;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  onChange?: (value: unknown) => void;
  onBlur?: () => void;
}

export interface JSONSchemaFieldDefinition {
  type: JSONSchemaFieldType;
  component: ComponentType<JSONSchemaFieldProps>;
}

export interface JSONSchemaFieldConfig {
  name: string;
  label?: string;
  description?: string;
  placeholder?: string;
  type?: JSONSchemaFieldType;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  hidden?: boolean;
  defaultValue?: unknown;
  options?: Array<{
    label: string;
    value: string | number | boolean;
  }>;
  schema: JSONSchema;
  renderLabel?: () => ReactNode;
}
