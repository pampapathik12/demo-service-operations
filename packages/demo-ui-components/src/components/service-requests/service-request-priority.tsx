import * as React from "react";
import { Badge } from "../ui/badge";
import type { ServiceRequestPriority } from "./service-request-card";

export interface ServiceRequestPriorityBadgeProps {
  priority: ServiceRequestPriority;
}

const variants: Record<
  ServiceRequestPriority,
  "secondary" | "default" | "destructive"
> = {
  low: "secondary",
  medium: "secondary",
  high: "default",
  urgent: "destructive",
};

export function ServiceRequestPriorityBadge({
  priority,
}: ServiceRequestPriorityBadgeProps) {
  return (
    <Badge variant={variants[priority]}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  );
}
