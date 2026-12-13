import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import type { MaintenanceStatus } from "./maintenance-card";

export interface MaintenanceDetailsProps {
  title: string;
  assetName: string;
  status: MaintenanceStatus;
  description?: string;
  maintenanceType?: string;
  scheduledDate?: string;
  completedDate?: string;
  assignedTechnician?: string;
  notes?: string;
  className?: string;
}

export function MaintenanceDetails({
  title,
  assetName,
  status,
  description,
  maintenanceType,
  scheduledDate,
  completedDate,
  assignedTechnician,
  notes,
  className,
}: MaintenanceDetailsProps) {
  const details = [
    ["Asset", assetName],
    ["Maintenance type", maintenanceType],
    ["Scheduled date", scheduledDate],
    ["Completed date", completedDate],
    ["Assigned technician", assignedTechnician],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <Badge variant="outline" className="w-fit">{status.replace("-", " ")}</Badge>
      </CardHeader>
      <CardContent className="space-y-5">
        {description && (
          <div className="space-y-1">
            <h3 className="text-sm font-medium">Description</h3>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">{description}</p>
          </div>
        )}
        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="space-y-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {notes && (
          <div className="space-y-1">
            <h3 className="text-sm font-medium">Notes</h3>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">{notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
