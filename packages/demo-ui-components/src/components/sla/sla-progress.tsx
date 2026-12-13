import * as React from "react";
import { cn } from "../../utils/cn";

export interface SlaProgressProps {
  label: string;
  percentage: number;
  status: "within-target" | "at-risk" | "breached";
  className?: string;
}

export function SlaProgress({
  label,
  percentage,
  status,
  className,
}: SlaProgressProps) {
  const safePercentage = Number.isFinite(percentage)
    ? Math.min(Math.max(percentage, 0), 100)
    : 0;

  const barColor =
    status === "breached"
      ? "bg-destructive"
      : status === "at-risk"
        ? "bg-amber-500"
        : "bg-primary";

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="tabular-nums text-muted-foreground">
          {safePercentage}%
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safePercentage}
      >
        <div
          className={cn("h-full rounded-full transition-all", barColor)}
          style={{ width: `${safePercentage}%` }}
        />
      </div>
    </div>
  );
}
