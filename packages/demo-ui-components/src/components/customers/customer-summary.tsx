import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";

export interface CustomerSummaryProps {
  totalRequests?: number;
  openRequests?: number;
  completedRequests?: number;
  totalAssets?: number;
  className?: string;
}

export function CustomerSummary({
  totalRequests = 0,
  openRequests = 0,
  completedRequests = 0,
  totalAssets = 0,
  className,
}: CustomerSummaryProps) {
  const metrics = [
    { label: "Total requests", value: totalRequests },
    { label: "Open requests", value: openRequests },
    { label: "Completed requests", value: completedRequests },
    { label: "Registered assets", value: totalAssets },
  ];

  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">
              {metric.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
