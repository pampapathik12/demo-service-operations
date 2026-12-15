import type { ReactNode } from "react";

interface FieldWrapperProps {
  name: string;
  label?: string;
  description?: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

export function FieldWrapper({
  name,
  label,
  description,
  required = false,
  error,
  children,
}: FieldWrapperProps) {
  return (
    <div className="json-schema-field">
      {label ? (
        <label htmlFor={name}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
      ) : null}

      {description ? <p id={`${name}-description`}>{description}</p> : null}

      {children}

      {error ? (
        <p id={`${name}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
