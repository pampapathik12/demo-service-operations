import * as React from "react";
import { Badge } from "../ui/badge";
import type { StockStatus } from "./inventory-item-card";

export interface StockStatusBadgeProps {
  status: StockStatus;
}

const variants: Record<StockStatus, "default" | "secondary" | "destructive"> = {
  "in-stock": "default",
  "low-stock": "secondary",
  "out-of-stock": "destructive",
};

export function StockStatusBadge({ status }: StockStatusBadgeProps) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
