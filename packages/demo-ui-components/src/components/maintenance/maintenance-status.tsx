import * as React from "react";
import { Badge } from "../ui/badge";
import type { MaintenanceStatus } from "./maintenance-card";

export interface MaintenanceStatusBadgeProps {
  status: MaintenanceStatus;
}

const variants: Record<MaintenanceStatus, "default" | "secondary" | "destructive" | "outline"> = {
  scheduled: "outline",
  "in-progress": "default",
  completed: "secondary",
  overdue: "destructive",
};

export function MaintenanceStatusBadge({ status }: MaintenanceStatusBadgeProps) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
