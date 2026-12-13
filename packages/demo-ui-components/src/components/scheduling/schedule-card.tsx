import * as React from "react";
import { CalendarDays, UserRound } from "lucide-react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type ScheduleStatus = "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled";

export interface ScheduleCardProps {
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  technicianName?: string;
  location?: string;
  status: ScheduleStatus;
  description?: string;
  className?: string;
  onClick?: () => void;
}

const variants: Record<ScheduleStatus, "default" | "secondary" | "destructive" | "outline"> = {
  scheduled: "outline",
  confirmed: "default",
  "in-progress": "default",
  completed: "secondary",
  cancelled: "destructive",
};

export function ScheduleCard({
  title,
  date,
  startTime,
  endTime,
  technicianName,
  location,
  status,
  description,
  className,
  onClick,
}: ScheduleCardProps) {
  const content = (
    <CardContent className="space-y-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{date}</p>
        </div>
        <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>
      </div>

      {description && <p className="text-sm text-muted-foreground">{description}</p>}

      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <CalendarDays className="size-4" />
          {startTime}{endTime ? ` – ${endTime}` : ""}
        </span>
        {technicianName && (
          <span className="flex items-center gap-1">
            <UserRound className="size-4" />
            {technicianName}
          </span>
        )}
        {location && <span>{location}</span>}
      </div>
    </CardContent>
  );

  return (
    <Card className={cn("min-w-0", onClick && "cursor-pointer hover:bg-accent/40", className)}>
      {onClick ? (
        <button type="button" onClick={onClick} className="block w-full text-left" aria-label={`View schedule ${title}`}>
          {content}
        </button>
      ) : content}
    </Card>
  );
}
