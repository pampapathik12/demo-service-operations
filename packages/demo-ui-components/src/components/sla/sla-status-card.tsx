import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type SlaStatus = "within-target" | "at-risk" | "breached" | "paused";

export interface SlaStatusCardProps {
  title: string;
  status: SlaStatus;
  target?: string;
  remainingTime?: string;
  actualTime?: string;
  description?: string;
  className?: string;
}

const variants: Record<SlaStatus, "default" | "secondary" | "destructive" | "outline"> = {
  "within-target": "default",
  "at-risk": "secondary",
  breached: "destructive",
  paused: "outline",
};

export function SlaStatusCard({
  title,
  status,
  target,
  remainingTime,
  actualTime,
  description,
  className,
}: SlaStatusCardProps) {
  return (
    <Card className={cn(className)}>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold">{title}</h3>
          <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>
        </div>

        {description && <p className="text-sm text-muted-foreground">{description}</p>}

        <div className="grid grid-cols-2 gap-4">
          {target && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Target</p>
              <p className="font-medium">{target}</p>
            </div>
          )}
          {remainingTime && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Remaining</p>
              <p className="font-medium">{remainingTime}</p>
            </div>
          )}
          {actualTime && (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Actual time</p>
              <p className="font-medium">{actualTime}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
