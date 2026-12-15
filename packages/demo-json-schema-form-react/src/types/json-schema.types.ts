export type JSONSchemaPrimitiveType =
  "string" | "number" | "integer" | "boolean" | "object" | "array" | "null";

export type JSONSchemaType =
  JSONSchemaPrimitiveType | JSONSchemaPrimitiveType[];

export interface JSONSchema {
  $schema?: string;
  $id?: string;
  $ref?: string;
  title?: string;
  description?: string;
  type?: JSONSchemaType;

  properties?: Record<string, JSONSchema>;
  required?: string[];
  additionalProperties?: boolean | JSONSchema;

  items?: JSONSchema | JSONSchema[];
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;

  enum?: readonly unknown[];
  const?: unknown;
  default?: unknown;
  examples?: unknown[];

  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
  multipleOf?: number;

  minLength?: number;
  maxLength?: number;
  pattern?: string;
  format?: string;

  allOf?: JSONSchema[];
  anyOf?: JSONSchema[];
  oneOf?: JSONSchema[];
  not?: JSONSchema;

  if?: JSONSchema;
  then?: JSONSchema;
  else?: JSONSchema;

  definitions?: Record<string, JSONSchema>;
  $defs?: Record<string, JSONSchema>;

  readOnly?: boolean;
  writeOnly?: boolean;
  deprecated?: boolean;

  [keyword: string]: unknown;
}

export type JSONSchemaProperties = Record<string, JSONSchema>;

export type JSONSchemaFormData = Record<string, unknown>;
