import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export interface StockLevelProps {
  label: string;
  quantity: number;
  minimumQuantity: number;
  unit?: string;
  className?: string;
}

export function StockLevel({
  label,
  quantity,
  minimumQuantity,
  unit = "units",
  className,
}: StockLevelProps) {
  const percentage =
    minimumQuantity > 0
      ? Math.min((quantity / minimumQuantity) * 100, 100)
      : quantity > 0 ? 100 : 0;

  const isLow = quantity <= minimumQuantity;

  return (
    <Card className={cn(className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{label}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-2xl font-semibold tabular-nums">{quantity} {unit}</span>
          <span className="text-xs text-muted-foreground">
            Minimum: {minimumQuantity} {unit}
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={quantity}
          aria-valuemin={0}
          aria-valuemax={Math.max(minimumQuantity, quantity, 1)}
          aria-label={`${label} stock level`}
        >
          <div
            className={cn("h-full rounded-full", isLow ? "bg-destructive" : "bg-primary")}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className={cn("text-xs", isLow ? "text-destructive" : "text-muted-foreground")}>
          {isLow ? "At or below minimum stock level" : "Stock level is sufficient"}
        </p>
      </CardContent>
    </Card>
  );
}
