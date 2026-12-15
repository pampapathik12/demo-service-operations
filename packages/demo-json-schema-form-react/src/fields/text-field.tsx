import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function TextField({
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
        type="text"
        value={typeof value === "string" ? value : ""}
        placeholder={schema.examples?.[0] as string | undefined}
        minLength={schema.minLength}
        maxLength={schema.maxLength}
        pattern={schema.pattern}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={Boolean(error)}
        aria-describedby={
          error
            ? `${name}-error`
            : schema.description
              ? `${name}-description`
              : undefined
        }
        onChange={(event) => onChange?.(event.target.value)}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
