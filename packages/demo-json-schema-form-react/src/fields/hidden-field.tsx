import type { JSONSchemaFieldProps } from "../types";

export function HiddenField({
  name,
  value,
  disabled,
  onChange,
}: JSONSchemaFieldProps) {
  return (
    <input
      id={name}
      name={name}
      type="hidden"
      value={value === undefined || value === null ? "" : String(value)}
      disabled={disabled}
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
}
