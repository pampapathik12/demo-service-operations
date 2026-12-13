import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface InventoryItemCardProps {
  name: string;
  itemCode: string;
  quantity: number;
  unit?: string;
  status: StockStatus;
  category?: string;
  location?: string;
  className?: string;
}

const variants: Record<StockStatus, "default" | "secondary" | "destructive"> = {
  "in-stock": "default",
  "low-stock": "secondary",
  "out-of-stock": "destructive",
};

export function InventoryItemCard({
  name,
  itemCode,
  quantity,
  unit = "units",
  status,
  category,
  location,
  className,
}: InventoryItemCardProps) {
  return (
    <Card className={cn("min-w-0", className)}>
      <CardContent className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold">{name}</h3>
            <p className="text-xs text-muted-foreground">Item ID: {itemCode}</p>
          </div>
          <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>
        </div>
        <p className="text-2xl font-semibold tabular-nums">
          {quantity} <span className="text-sm font-normal text-muted-foreground">{unit}</span>
        </p>
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          {category && <span>{category}</span>}
          {location && <span>{location}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
