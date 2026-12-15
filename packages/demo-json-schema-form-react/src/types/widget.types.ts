import type { ComponentType } from "react";

import type { JSONSchemaFieldProps } from "./field.types";

export interface JSONSchemaWidgetDefinition {
  name: string;
  component: ComponentType<JSONSchemaFieldProps>;
}

export type JSONSchemaWidgetRegistry = Record<
  string,
  JSONSchemaWidgetDefinition
>;

export interface JSONSchemaWidgetProps extends JSONSchemaFieldProps {
  widget?: string;
}
