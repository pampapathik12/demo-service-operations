import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";

export interface StatCardProps {
  title: string;
  value: React.ReactNode;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string;
    label?: string;
    direction?: "up" | "down" | "neutral";
  };
  className?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon,
  trend,
  className,
}: StatCardProps) {
  const trendColor =
    trend?.direction === "up"
      ? "text-green-600"
      : trend?.direction === "down"
        ? "text-destructive"
        : "text-muted-foreground";

  return (
    <Card className={cn(className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          {icon && <div className="text-muted-foreground">{icon}</div>}
        </div>

        <div className="mt-2 text-2xl font-bold tabular-nums">{value}</div>

        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}

        {trend && (
          <p className={cn("mt-2 text-xs font-medium", trendColor)}>
            {trend.value} {trend.label}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
