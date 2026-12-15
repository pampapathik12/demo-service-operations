import { toNestErrors } from "@hookform/resolvers";

import {
  useForm,
  type DefaultValues,
  type FieldError,
  type FieldValues,
  type Mode,
  type Resolver,
} from "react-hook-form";

import { validateJSONSchema } from "../lib";

import type { FormValidationError, JSONSchema } from "../types";

interface UseJSONSchemaFormOptions<TFieldValues extends FieldValues> {
  schema: JSONSchema;
  defaultValues?: TFieldValues;
  mode?: Mode;
  onSubmit: (values: TFieldValues) => void | Promise<void>;
  onValidationError?: (errors: FormValidationError[]) => void;
}

export function useJSONSchemaForm<TFieldValues extends FieldValues>({
  schema,
  defaultValues,
  mode = "onSubmit",
  onSubmit,
  onValidationError,
}: UseJSONSchemaFormOptions<TFieldValues>) {
  const resolver: Resolver<TFieldValues> = async (
    values,
    _context,
    options,
  ) => {
    const result = validateJSONSchema(schema, values);

    if (result.valid) {
      return {
        values,
        errors: {},
      };
    }

    const fieldErrors: Record<string, FieldError> = {};

    for (const validationError of result.errors) {
      const path = validationError.path || "root.schema";

      if (!fieldErrors[path]) {
        fieldErrors[path] = {
          type: validationError.keyword,
          message: validationError.message,
        };
      }
    }

    return {
      values: {},
      errors: toNestErrors(fieldErrors, options),
    };
  };

  const form = useForm<TFieldValues>({
    defaultValues: defaultValues as DefaultValues<TFieldValues>,
    mode,
    resolver,
  });

  const invalidHandler = () => {
    const result = validateJSONSchema(schema, form.getValues());

    onValidationError?.(result.errors);
  };

  const submitHandler = form.handleSubmit(onSubmit, invalidHandler);

  return {
    form,
    submitHandler,
    isSubmitting: form.formState.isSubmitting,
    isDirty: form.formState.isDirty,
    isValid: form.formState.isValid,
    errors: form.formState.errors,
    reset: form.reset,
    watch: form.watch,
    setValue: form.setValue,
    getValues: form.getValues,
    register: form.register,
    control: form.control,
    setError: form.setError,
    clearErrors: form.clearErrors,
  };
}
