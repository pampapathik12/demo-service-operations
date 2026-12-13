import * as React from "react";
import { cn } from "../../utils/cn";

export type StatusVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";

export interface StatusBadgeProps {
  status: string;
  variant?: StatusVariant;
  showDot?: boolean;
  className?: string;
}

const variantClasses: Record<StatusVariant, string> = {
  default: "border-primary/20 bg-primary/10 text-primary",
  success: "border-green-600/20 bg-green-600/10 text-green-700 dark:text-green-400",
  warning: "border-yellow-600/20 bg-yellow-600/10 text-yellow-700 dark:text-yellow-400",
  danger: "border-destructive/20 bg-destructive/10 text-destructive",
  info: "border-blue-600/20 bg-blue-600/10 text-blue-700 dark:text-blue-400",
  neutral: "border-border bg-muted text-muted-foreground",
};

export function StatusBadge({
  status,
  variant = "neutral",
  showDot = true,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium",
        variantClasses[variant],
        className,
      )}
    >
      {showDot && (
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-current"
        />
      )}
      {status}
    </span>
  );
}
