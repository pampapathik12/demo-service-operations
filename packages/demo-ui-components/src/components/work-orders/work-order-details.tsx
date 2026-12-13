import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import type { WorkOrderStatus } from "./work-order-card";

export interface WorkOrderDetailsProps {
  workOrderNumber: string;
  title: string;
  status: WorkOrderStatus;
  description?: string;
  assetName?: string;
  technicianName?: string;
  customerName?: string;
  scheduledDate?: string;
  completedDate?: string;
  className?: string;
}

export function WorkOrderDetails({
  workOrderNumber,
  title,
  status,
  description,
  assetName,
  technicianName,
  customerName,
  scheduledDate,
  completedDate,
  className,
}: WorkOrderDetailsProps) {
  const details = [
    ["Asset", assetName],
    ["Technician", technicianName],
    ["Customer", customerName],
    ["Scheduled date", scheduledDate],
    ["Completed date", completedDate],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <p className="text-sm text-muted-foreground">{workOrderNumber}</p>
        <CardTitle>{title}</CardTitle>
        <Badge variant="outline" className="w-fit">{status.replace("-", " ")}</Badge>
      </CardHeader>
      <CardContent className="space-y-5">
        {description && <p className="whitespace-pre-wrap text-sm text-muted-foreground">{description}</p>}
        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="space-y-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
