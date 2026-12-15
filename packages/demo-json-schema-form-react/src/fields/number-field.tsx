import type { JSONSchemaFieldProps } from "../types";
import { FieldWrapper } from "./field-utils";

export function NumberField({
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
  const isInteger = schema.type === "integer";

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
        type="number"
        value={typeof value === "number" && Number.isFinite(value) ? value : ""}
        min={schema.minimum}
        max={schema.maximum}
        step={isInteger ? 1 : (schema.multipleOf ?? "any")}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={Boolean(error)}
        onChange={(event) => {
          const inputValue = event.target.value;

          if (inputValue.trim() === "") {
            onChange?.(undefined);
            return;
          }

          const parsedValue = Number(inputValue);

          if (Number.isFinite(parsedValue)) {
            onChange?.(parsedValue);
          }
        }}
        onBlur={onBlur}
      />
    </FieldWrapper>
  );
}
