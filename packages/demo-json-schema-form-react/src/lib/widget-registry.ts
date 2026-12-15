import type { ComponentType } from "react";

import type {
  JSONSchemaFieldProps,
  JSONSchemaWidgetDefinition,
} from "../types";

const widgetRegistry = new Map<string, ComponentType<JSONSchemaFieldProps>>();

export function registerJSONSchemaWidget(
  definition: JSONSchemaWidgetDefinition,
): void {
  const name = definition.name.trim();

  if (!name) {
    throw new Error("A custom widget must have a non-empty name.");
  }

  widgetRegistry.set(name, definition.component);
}

export function unregisterJSONSchemaWidget(name: string): boolean {
  return widgetRegistry.delete(name);
}

export function getJSONSchemaWidget(
  name: string,
): ComponentType<JSONSchemaFieldProps> | undefined {
  return widgetRegistry.get(name);
}

export function getRegisteredJSONSchemaWidgets(): string[] {
  return Array.from(widgetRegistry.keys());
}
