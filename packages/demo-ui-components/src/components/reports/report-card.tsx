import * as React from "react";
import { cn } from "../../utils/cn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export interface ReportCardProps {
  title: string;
  description?: string;
  period?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function ReportCard({
  title,
  description,
  period,
  icon,
  actions,
  children,
  className,
}: ReportCardProps) {
  return (
    <Card className={cn("min-w-0", className)}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            {icon && <div className="text-muted-foreground">{icon}</div>}
            <div className="space-y-1">
              <CardTitle>{title}</CardTitle>
              {description && <CardDescription>{description}</CardDescription>}
              {period && (
                <p className="text-xs text-muted-foreground">{period}</p>
              )}
            </div>
          </div>
          {actions}
        </div>
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
    </Card>
  );
}
