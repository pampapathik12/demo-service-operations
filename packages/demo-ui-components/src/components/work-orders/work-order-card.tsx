import * as React from "react";
import { CalendarDays, UserRound } from "lucide-react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type WorkOrderStatus = "draft" | "scheduled" | "in-progress" | "completed" | "cancelled";

export interface WorkOrderCardProps {
  workOrderNumber: string;
  title: string;
  status: WorkOrderStatus;
  assetName?: string;
  technicianName?: string;
  scheduledDate?: string;
  description?: string;
  className?: string;
  onClick?: () => void;
}

const variants: Record<WorkOrderStatus, "secondary" | "default" | "destructive" | "outline"> = {
  draft: "secondary",
  scheduled: "outline",
  "in-progress": "default",
  completed: "secondary",
  cancelled: "destructive",
};

export function WorkOrderCard({
  workOrderNumber,
  title,
  status,
  assetName,
  technicianName,
  scheduledDate,
  description,
  className,
  onClick,
}: WorkOrderCardProps) {
  const content = (
    <CardContent className="space-y-3 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs text-muted-foreground">{workOrderNumber}</p>
          <h3 className="font-semibold">{title}</h3>
        </div>
        <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>
      </div>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        {assetName && <span>{assetName}</span>}
        {technicianName && (
          <span className="flex items-center gap-1"><UserRound className="size-4" />{technicianName}</span>
        )}
        {scheduledDate && (
          <span className="flex items-center gap-1"><CalendarDays className="size-4" />{scheduledDate}</span>
        )}
      </div>
    </CardContent>
  );

  return (
    <Card className={cn("min-w-0", onClick && "cursor-pointer hover:bg-accent/40", className)}>
      {onClick ? (
        <button type="button" onClick={onClick} className="block w-full text-left" aria-label={`View work order ${workOrderNumber}`}>
          {content}
        </button>
      ) : content}
    </Card>
  );
}
