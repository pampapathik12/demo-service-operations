import type { JSONSchema, JSONSchemaVisibilityCondition } from "../types";

function getValueAtPath(values: unknown, path: string): unknown {
  if (!path.trim()) {
    return undefined;
  }

  return path.split(".").reduce<unknown>((current, segment) => {
    if (current === null || typeof current !== "object") {
      return undefined;
    }

    return (current as Record<string, unknown>)[segment];
  }, values);
}

function isVisibilityCondition(
  value: unknown,
): value is JSONSchemaVisibilityCondition {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const condition = value as Record<string, unknown>;

  return typeof condition.field === "string";
}

export function isJSONSchemaFieldVisible(
  schema: JSONSchema,
  formValues: unknown,
): boolean {
  const rawCondition = schema["x-visibleWhen"];

  // Fields without this UI extension are visible by default.
  if (rawCondition === undefined) {
    return true;
  }

  // An invalid condition should not silently hide a field.
  if (!isVisibilityCondition(rawCondition)) {
    return true;
  }

  const condition = rawCondition;
  const actualValue = getValueAtPath(formValues, condition.field);

  if (condition.exists !== undefined) {
    const hasValue =
      actualValue !== undefined && actualValue !== null && actualValue !== "";

    if (hasValue !== condition.exists) {
      return false;
    }
  }

  if (
    Object.prototype.hasOwnProperty.call(condition, "equals") &&
    !Object.is(actualValue, condition.equals)
  ) {
    return false;
  }

  if (
    Object.prototype.hasOwnProperty.call(condition, "notEquals") &&
    Object.is(actualValue, condition.notEquals)
  ) {
    return false;
  }

  if (condition.in !== undefined) {
    if (
      !Array.isArray(condition.in) ||
      !condition.in.some((candidate) => Object.is(candidate, actualValue))
    ) {
      return false;
    }
  }

  return true;
}
