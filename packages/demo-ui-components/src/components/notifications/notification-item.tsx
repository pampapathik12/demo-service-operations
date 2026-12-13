import * as React from "react";
import { cn } from "../../utils/cn";

export interface NotificationItemProps {
  title: string;
  description?: string;
  timestamp?: string;
  read?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function NotificationItem({
  title,
  description,
  timestamp,
  read = false,
  icon,
  onClick,
  className,
}: NotificationItemProps) {
  const content = (
    <>
      {icon && (
        <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          {icon}
        </span>
      )}

      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className="text-sm font-medium">{title}</span>
          {!read && (
            <span
              aria-label="Unread notification"
              className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
            />
          )}
        </span>

        {description && (
          <span className="mt-1 block text-sm text-muted-foreground">
            {description}
          </span>
        )}

        {timestamp && (
          <span className="mt-2 block text-xs text-muted-foreground">
            {timestamp}
          </span>
        )}
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "flex w-full gap-3 rounded-md p-3 text-left transition-colors hover:bg-accent",
          !read && "bg-accent/40",
          className,
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "flex gap-3 rounded-md p-3",
        !read && "bg-accent/40",
        className,
      )}
    >
      {content}
    </div>
  );
}
