import type { JSONSchema, JSONSchemaFieldType } from "../types";

export function resolveJSONSchemaFieldType(
  schema: JSONSchema,
): JSONSchemaFieldType | undefined {
  if (schema.writeOnly) {
    return "password";
  }

  if (schema.enum && schema.enum.length > 0) {
    return "select";
  }

  const schemaTypes = Array.isArray(schema.type)
    ? schema.type
    : schema.type
      ? [schema.type]
      : [];

  if (schemaTypes.includes("boolean")) {
    return "checkbox";
  }

  if (schemaTypes.includes("integer")) {
    return "integer";
  }

  if (schemaTypes.includes("number")) {
    return "number";
  }

  if (schemaTypes.includes("array")) {
    return "array";
  }

  if (schemaTypes.includes("object")) {
    return "object";
  }

  if (schemaTypes.includes("string")) {
    if (schema.format === "email") {
      return "email";
    }

    if (schema.format === "date") {
      return "date";
    }

    return "text";
  }

  return undefined;
}
