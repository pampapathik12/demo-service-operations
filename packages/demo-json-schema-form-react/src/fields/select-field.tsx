import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function SelectField({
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
  const options = schema.enum ?? [];

  return (
    <FieldWrapper
      name={name}
      label={schema.title ?? name}
      description={schema.description}
      required={required}
      error={error}
    >
      <select
        id={name}
        name={name}
        value={value === undefined || value === null ? "" : String(value)}
        required={required}
        disabled={disabled || readOnly}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          const selected = options.find(
            (option) => String(option) === event.target.value,
          );

          onChange?.(selected);
        }}
        onBlur={onBlur}
      >
        <option value="">Select an option</option>

        {options.map((option, index) => (
          <option key={`${String(option)}-${index}`} value={String(option)}>
            {String(option)}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}
