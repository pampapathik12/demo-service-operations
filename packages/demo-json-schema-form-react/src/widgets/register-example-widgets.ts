import { registerJSONSchemaWidget } from "../lib";
import { PriorityWidget } from "./priority-widget";

export function registerExampleJSONSchemaWidgets(): void {
  registerJSONSchemaWidget({
    name: "priority-picker",
    component: PriorityWidget,
  });
}
