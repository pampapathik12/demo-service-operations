import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function TextareaField({
  name,
  schema,
  value,
  required,
  disabled,
  readOnly,
  error,
  onChange,
  onBlur,
}: JSONSchemaFieldProps) {
  return (
    <FieldWrapper
      name={name}
      label={schema.title ?? name}
      description={schema.description}
      required={required}
      error={error}
    >
      <textarea
        id={name}
        name={name}
        value={typeof value === "string" ? value : ""}
        minLength={schema.minLength}
        maxLength={schema.maxLength}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        rows={4}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
