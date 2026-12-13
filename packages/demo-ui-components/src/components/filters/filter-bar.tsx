import * as React from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "../../utils/cn";
import { Button } from "../ui/button";

export interface FilterBarProps {
  children?: React.ReactNode;
  onReset?: () => void;
  resetLabel?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function FilterBar({
  children,
  onReset,
  resetLabel = "Reset filters",
  actions,
  className,
}: FilterBarProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border bg-card p-3 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-end gap-3">
        {children}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {actions}

        {onReset && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
          >
            <RotateCcw className="size-4" />
            {resetLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
