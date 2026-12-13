import * as React from "react";
import { CalendarDays, Wrench } from "lucide-react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type MaintenanceStatus = "scheduled" | "in-progress" | "completed" | "overdue";

export interface MaintenanceCardProps {
  title: string;
  assetName: string;
  status: MaintenanceStatus;
  maintenanceType?: string;
  scheduledDate?: string;
  assignedTechnician?: string;
  description?: string;
  className?: string;
  onClick?: () => void;
}

const variants: Record<MaintenanceStatus, "default" | "secondary" | "destructive" | "outline"> = {
  scheduled: "outline",
  "in-progress": "default",
  completed: "secondary",
  overdue: "destructive",
};

export function MaintenanceCard({
  title,
  assetName,
  status,
  maintenanceType,
  scheduledDate,
  assignedTechnician,
  description,
  className,
  onClick,
}: MaintenanceCardProps) {
  const content = (
    <CardContent className="space-y-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{assetName}</p>
        </div>
        <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>
      </div>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        {maintenanceType && (
          <span className="flex items-center gap-1"><Wrench className="size-4" />{maintenanceType}</span>
        )}
        {scheduledDate && (
          <span className="flex items-center gap-1"><CalendarDays className="size-4" />{scheduledDate}</span>
        )}
        {assignedTechnician && <span>{assignedTechnician}</span>}
      </div>
    </CardContent>
  );

  return (
    <Card className={cn("min-w-0", onClick && "cursor-pointer hover:bg-accent/40", className)}>
      {onClick ? (
        <button type="button" onClick={onClick} className="block w-full text-left" aria-label={`View maintenance ${title}`}>
          {content}
        </button>
      ) : content}
    </Card>
  );
}
