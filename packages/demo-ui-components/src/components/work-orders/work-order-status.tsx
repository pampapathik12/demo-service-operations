import * as React from "react";
import { Badge } from "../ui/badge";
import type { WorkOrderStatus } from "./work-order-card";

export interface WorkOrderStatusBadgeProps {
  status: WorkOrderStatus;
}

const variants: Record<WorkOrderStatus, "secondary" | "default" | "destructive" | "outline"> = {
  draft: "secondary",
  scheduled: "outline",
  "in-progress": "default",
  completed: "secondary",
  cancelled: "destructive",
};

export function WorkOrderStatusBadge({ status }: WorkOrderStatusBadgeProps) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
