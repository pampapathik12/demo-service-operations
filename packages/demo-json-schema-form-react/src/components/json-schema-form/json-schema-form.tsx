"use client";

import { useEffect } from "react";

import { FormProvider, type FieldValues } from "react-hook-form";

import { useJSONSchemaForm } from "../../hooks";

import type { JSONSchemaFormProps } from "../../types";

import { JSONSchemaFieldRenderer } from "./json-schema-field-renderer";

export function JSONSchemaForm<TFieldValues extends FieldValues = FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  onChange,
  onValidationError,
  mode = "onSubmit",
  disabled = false,
  readOnly = false,
  className,
  id,
  submitLabel = "Submit",
  showSubmitButton = true,
  loading = false,
  children,
}: JSONSchemaFormProps<TFieldValues>) {
  const { form, submitHandler, isSubmitting } = useJSONSchemaForm<TFieldValues>(
    {
      schema,
      defaultValues,
      mode,
      onSubmit,
      onValidationError,
    },
  );

  const currentValues = form.watch();
  const properties = Object.entries(schema.properties ?? {});
  const requiredProperties = schema.required ?? [];

  useEffect(() => {
    if (!onChange) {
      return;
    }

    const subscription = form.watch((values) => {
      onChange(values as Partial<TFieldValues>);
    });

    return () => subscription.unsubscribe();
  }, [form.watch, onChange]);

  return (
    <FormProvider {...form}>
      <form id={id} className={className} onSubmit={submitHandler} noValidate>
        {properties.map(([propertyName, propertySchema]) => (
          <JSONSchemaFieldRenderer
            key={propertyName}
            name={propertyName}
            schema={propertySchema}
            formValues={currentValues}
            required={requiredProperties.includes(propertyName)}
            disabled={disabled || loading}
            readOnly={readOnly}
          />
        ))}

        {children}

        {showSubmitButton ? (
          <button type="submit" disabled={disabled || loading || isSubmitting}>
            {loading || isSubmitting ? "Submitting..." : submitLabel}
          </button>
        ) : null}
      </form>
    </FormProvider>
  );
}
