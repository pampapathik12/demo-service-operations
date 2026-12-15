import type { JSONSchemaFieldProps } from "../types";

const PRIORITY_OPTIONS = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
  { label: "Urgent", value: "urgent" },
] as const;

export function PriorityWidget(props: JSONSchemaFieldProps) {
  const selectedValue = typeof props.value === "string" ? props.value : "";

  const label = props.schema.title ?? props.name;

  return (
    <div className="json-schema-priority-widget">
      <label htmlFor={props.name}>
        {label}
        {props.required ? " *" : ""}
      </label>

      {props.schema.description ? <p>{props.schema.description}</p> : null}

      <select
        id={props.name}
        name={props.name}
        value={selectedValue}
        disabled={props.disabled || props.readOnly}
        required={props.required}
        aria-invalid={Boolean(props.error)}
        aria-describedby={props.error ? `${props.name}-error` : undefined}
        onChange={(event) => props.onChange?.(event.target.value)}
        onBlur={props.onBlur}
      >
        <option value="">Select priority</option>

        {PRIORITY_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {props.error ? (
        <p id={`${props.name}-error`} role="alert">
          {props.error}
        </p>
      ) : null}
    </div>
  );
}
