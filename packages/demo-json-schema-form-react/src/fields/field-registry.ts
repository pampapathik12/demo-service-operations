import type { ComponentType } from "react";

import type { JSONSchemaFieldProps, JSONSchemaFieldType } from "../types";

import { TextField } from "./text-field";
import { EmailField } from "./email-field";
import { PasswordField } from "./password-field";
import { TextareaField } from "./textarea-field";
import { NumberField } from "./number-field";
import { CheckboxField } from "./checkbox-field";
import { SelectField } from "./select-field";
import { RadioField } from "./radio-field";
import { DateField } from "./date-field";
import { HiddenField } from "./hidden-field";

export type JSONSchemaFieldRegistry = Partial<
  Record<JSONSchemaFieldType, ComponentType<JSONSchemaFieldProps>>
>;

export const JSON_SCHEMA_FIELD_REGISTRY: JSONSchemaFieldRegistry = {
  text: TextField,
  email: EmailField,
  password: PasswordField,
  textarea: TextareaField,
  number: NumberField,
  integer: NumberField,
  checkbox: CheckboxField,
  select: SelectField,
  radio: RadioField,
  date: DateField,
  hidden: HiddenField,
};

export function getJSONSchemaFieldComponent(
  fieldType: JSONSchemaFieldType,
): ComponentType<JSONSchemaFieldProps> | undefined {
  return JSON_SCHEMA_FIELD_REGISTRY[fieldType];
}
