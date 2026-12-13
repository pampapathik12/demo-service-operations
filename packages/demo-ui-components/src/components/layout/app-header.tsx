import * as React from "react";
import { cn } from "../../utils/cn";

export interface AppHeaderProps
  extends React.HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  logo?: React.ReactNode;
}

export function AppHeader({
  title,
  description,
  actions,
  logo,
  className,
  ...props
}: AppHeaderProps) {
  return (
    <header
      className={cn(
        "flex min-h-16 items-center justify-between gap-4 border-b bg-background px-6 py-3",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        {logo}
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold">{title}</h1>
          {description && (
            <p className="truncate text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
