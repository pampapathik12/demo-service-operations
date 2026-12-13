import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../ui/badge";
import type { SlaStatus } from "./sla-status-card";

export interface SlaIndicatorProps {
  status: SlaStatus;
  label?: string;
  className?: string;
}

const variants: Record<SlaStatus, "default" | "secondary" | "destructive" | "outline"> = {
  "within-target": "default",
  "at-risk": "secondary",
  breached: "destructive",
  paused: "outline",
};

export function SlaIndicator({
  status,
  label,
  className,
}: SlaIndicatorProps) {
  return (
    <Badge variant={variants[status]} className={cn(className)}>
      {label ?? status.replace("-", " ")}
    </Badge>
  );
}
