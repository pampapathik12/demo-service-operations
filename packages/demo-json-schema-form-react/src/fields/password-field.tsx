import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function PasswordField({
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
        type="password"
        value={typeof value === "string" ? value : ""}
        minLength={schema.minLength}
        maxLength={schema.maxLength}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        autoComplete="new-password"
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
