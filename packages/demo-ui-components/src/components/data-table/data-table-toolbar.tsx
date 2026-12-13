import * as React from "react";
import { cn } from "../../utils/cn";

export interface DataTableToolbarProps {
  children?: React.ReactNode;
  className?: string;
  actions?: React.ReactNode;
}

export function DataTableToolbar({
  children,
  className,
  actions,
}: DataTableToolbarProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {children}
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
