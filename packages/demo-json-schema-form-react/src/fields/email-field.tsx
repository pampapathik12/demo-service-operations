import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function EmailField({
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
      <input
        id={name}
        name={name}
        type="email"
        value={typeof value === "string" ? value : ""}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
