import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function RadioField({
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
      <div role="radiogroup" aria-label={schema.title ?? name}>
        {options.map((option, index) => {
          const optionValue = String(option);
          const optionId = `${name}-${index}`;

          return (
            <div key={optionId}>
              <input
                id={optionId}
                name={name}
                type="radio"
                value={optionValue}
                checked={value === option}
                required={required && index === 0}
                disabled={disabled || readOnly}
                onChange={() => onChange?.(option)}
                onBlur={onBlur}
              />

              <label htmlFor={optionId}>{optionValue}</label>
            </div>
          );
        })}
      </div>
    </FieldWrapper>
  );
}
