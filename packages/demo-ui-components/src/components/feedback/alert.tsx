import * as React from "react";
import { cn } from "../../utils/cn";

export type AlertVariant = "default" | "success" | "warning" | "destructive";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  icon?: React.ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  default: "border-border bg-card text-card-foreground",
  success: "border-green-600/30 bg-green-50 text-green-950 dark:bg-green-950/20 dark:text-green-200",
  warning: "border-yellow-600/30 bg-yellow-50 text-yellow-950 dark:bg-yellow-950/20 dark:text-yellow-200",
  destructive: "border-destructive/30 bg-destructive/10 text-destructive",
};

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "default",
      title,
      icon,
      className,
      children,
      role = "alert",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role={role}
      className={cn(
        "relative flex gap-3 rounded-lg border p-4 text-sm",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="mt-0.5 shrink-0" aria-hidden="true">
          {icon}
        </span>
      )}

      <div className="min-w-0 flex-1 space-y-1">
        {title && <h3 className="font-semibold">{title}</h3>}
        <div className="text-sm opacity-90">{children}</div>
      </div>
    </div>
  ),
);

Alert.displayName = "Alert";
