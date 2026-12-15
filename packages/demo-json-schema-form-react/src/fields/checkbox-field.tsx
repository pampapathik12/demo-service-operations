import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function CheckboxField({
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
        type="checkbox"
        checked={value === true}
        required={required}
        disabled={disabled || readOnly}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange?.(event.target.checked)}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
