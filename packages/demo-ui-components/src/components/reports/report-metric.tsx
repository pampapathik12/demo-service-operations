import * as React from "react";
import { cn } from "../../utils/cn";

export interface ReportMetricProps {
  label: string;
  value: React.ReactNode;
  description?: string;
  className?: string;
}

export function ReportMetric({
  label,
  value,
  description,
  className,
}: ReportMetricProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-semibold tabular-nums">{value}</p>
      {description && (
        <p className="text-xs text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
