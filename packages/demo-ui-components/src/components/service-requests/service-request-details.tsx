import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import type { ServiceRequestPriority } from "./service-request-card";

export interface ServiceRequestDetailsProps {
  requestNumber: string;
  title: string;
  description?: string;
  status: string;
  priority: ServiceRequestPriority;
  customerName: string;
  assignedTechnician?: string;
  category?: string;
  location?: string;
  createdAt?: string;
  dueAt?: string;
  className?: string;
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

export function ServiceRequestDetails({
  requestNumber,
  title,
  description,
  status,
  priority,
  customerName,
  assignedTechnician,
  category,
  location,
  createdAt,
  dueAt,
  className,
}: ServiceRequestDetailsProps) {
  const details = [
    { label: "Customer", value: customerName },
    { label: "Assigned technician", value: assignedTechnician },
    { label: "Category", value: category },
    { label: "Location", value: location },
    { label: "Created", value: createdAt },
    { label: "Due date", value: dueAt },
  ].filter((item) => Boolean(item.value));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <p className="text-sm text-muted-foreground">{requestNumber}</p>
        <CardTitle>{title}</CardTitle>
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant={priorityVariants[priority]}>{priority}</Badge>
          <Badge variant="outline">{status}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {description && (
          <div className="space-y-1">
            <h3 className="text-sm font-medium">Description</h3>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {description}
            </p>
          </div>
        )}

        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="min-w-0 space-y-1">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="break-words text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
