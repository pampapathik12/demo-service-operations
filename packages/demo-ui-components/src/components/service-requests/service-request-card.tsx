import * as React from "react";
import { CalendarDays, UserRound } from "lucide-react";
import { cn } from "../../utils/cn";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

export type ServiceRequestPriority = "low" | "medium" | "high" | "urgent";

export interface ServiceRequestCardProps {
  requestNumber: string;
  title: string;
  customerName: string;
  status: string;
  priority: ServiceRequestPriority;
  assignedTechnician?: string;
  createdAt?: string;
  description?: string;
  className?: string;
  onClick?: () => void;
}

const priorityVariants: Record<
  ServiceRequestPriority,
  "secondary" | "default" | "destructive"
> = {
  low: "secondary",
  medium: "secondary",
  high: "default",
  urgent: "destructive",
};

export function ServiceRequestCard({
  requestNumber,
  title,
  customerName,
  status,
  priority,
  assignedTechnician,
  createdAt,
  description,
  className,
  onClick,
}: ServiceRequestCardProps) {
  const content = (
    <CardContent className="space-y-3 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{requestNumber}</p>
          <h3 className="mt-1 font-semibold">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant={priorityVariants[priority]}>{priority}</Badge>
          <Badge variant="outline">{status}</Badge>
        </div>
      </div>

      {description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {description}
        </p>
      )}

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <UserRound className="size-4" />
          {customerName}
        </span>

        {assignedTechnician && (
          <span className="flex items-center gap-1">
            <UserRound className="size-4" />
            {assignedTechnician}
          </span>
        )}

        {createdAt && (
          <span className="flex items-center gap-1">
            <CalendarDays className="size-4" />
            {createdAt}
          </span>
        )}
      </div>
    </CardContent>
  );

  return (
    <Card
      className={cn(
        "min-w-0",
        onClick && "cursor-pointer transition-colors hover:bg-accent/40",
        className,
      )}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="block w-full text-left"
          aria-label={`View service request ${requestNumber}`}
        >
          {content}
        </button>
      ) : (
        content
      )}
    </Card>
  );
}
