import * as React from "react";
import { cn } from "../../utils/cn";
import { EmptyState } from "../common/empty-state";
import {
  NotificationItem,
  type NotificationItemProps,
} from "./notification-item";

export interface NotificationListProps {
  notifications: NotificationItemProps[];
  emptyMessage?: string;
  className?: string;
}

export function NotificationList({
  notifications,
  emptyMessage = "You're all caught up.",
  className,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <EmptyState
        title="No notifications"
        description={emptyMessage}
        className={className}
      />
    );
  }

  return (
    <div
      aria-label="Notifications"
      className={cn("divide-y rounded-lg border", className)}
    >
      {notifications.map((notification, index) => (
        <NotificationItem
          key={`${notification.title}-${notification.timestamp ?? index}`}
          {...notification}
        />
      ))}
    </div>
  );
}
