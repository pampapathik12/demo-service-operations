import * as React from "react";
import { cn } from "../../utils/cn";

export interface LoadingStateProps {
  message?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function LoadingState({
  message = "Loading...",
  className,
  size = "md",
}: LoadingStateProps) {
  const spinnerSize = {
    sm: "size-4 border-2",
    md: "size-6 border-2",
    lg: "size-9 border-[3px]",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center gap-3 text-sm text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "animate-spin rounded-full border-current border-t-transparent",
          spinnerSize[size],
        )}
      />
      <span>{message}</span>
    </div>
  );
}
