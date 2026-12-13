import * as React from "react";
import { Badge } from "../ui/badge";
import type { ScheduleStatus } from "./schedule-card";

export interface ScheduleStatusBadgeProps {
  status: ScheduleStatus;
}

const variants: Record<ScheduleStatus, "default" | "secondary" | "destructive" | "outline"> = {
  scheduled: "outline",
  confirmed: "default",
  "in-progress": "default",
  completed: "secondary",
  cancelled: "destructive",
};

export function ScheduleStatusBadge({ status }: ScheduleStatusBadgeProps) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
