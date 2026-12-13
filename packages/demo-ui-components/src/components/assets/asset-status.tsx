import * as React from "react";
import { Badge } from "../ui/badge";
import type { AssetStatus } from "./asset-card";

export interface AssetStatusBadgeProps {
  status: AssetStatus;
}

const variants: Record<AssetStatus, "default" | "secondary" | "destructive" | "outline"> = {
  active: "default",
  inactive: "secondary",
  "under-maintenance": "destructive",
  retired: "outline",
};

export function AssetStatusBadge({ status }: AssetStatusBadgeProps) {
  return <Badge variant={variants[status]}>{status.replace("-", " ")}</Badge>;
}
