import Ajv, { type AnySchema, type ErrorObject } from "ajv";

import addFormats from "ajv-formats";

import type {
  FormValidationError,
  FormValidationResult,
  JSONSchema,
} from "../types";

const ajv = new Ajv({
  allErrors: true,
  strict: false,
  allowUnionTypes: true,
});

addFormats(ajv);

function decodeJsonPointerSegment(segment: string): string {
  return segment.replace(/~1/g, "/").replace(/~0/g, "~");
}

function getFieldPath(
  instancePath: string,
  keyword: string,
  params: Record<string, unknown>,
): string {
  const segments = instancePath
    .split("/")
    .filter(Boolean)
    .map(decodeJsonPointerSegment);

  if (keyword === "required" && typeof params.missingProperty === "string") {
    segments.push(params.missingProperty);
  }

  if (
    keyword === "additionalProperties" &&
    typeof params.additionalProperty === "string"
  ) {
    segments.push(params.additionalProperty);
  }

  return segments.join(".");
}

function mapValidationErrors(errors: ErrorObject[]): FormValidationError[] {
  return errors.map((error) => {
    const params = error.params as Record<string, unknown>;

    const path = getFieldPath(error.instancePath, error.keyword, params);

    const field = path.length > 0 ? path.split(".").at(-1) : undefined;

    return {
      path,
      field,
      keyword: error.keyword,
      message: error.message ?? "Value is invalid.",
      params,
    };
  });
}

export function validateJSONSchema(
  schema: JSONSchema,
  data: unknown,
): FormValidationResult {
  const validate = ajv.compile(schema as AnySchema);
  const valid = validate(data);

  return {
    valid: Boolean(valid),
    errors:
      valid || !validate.errors ? [] : mapValidationErrors(validate.errors),
  };
}
