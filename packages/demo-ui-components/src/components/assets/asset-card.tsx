import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export type AssetStatus = "active" | "inactive" | "under-maintenance" | "retired";

export interface AssetCardProps {
  name: string;
  assetCode: string;
  category?: string;
  location?: string;
  status: AssetStatus;
  serialNumber?: string;
  actions?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const statusVariants: Record<AssetStatus, "default" | "secondary" | "destructive" | "outline"> = {
  active: "default",
  inactive: "secondary",
  "under-maintenance": "destructive",
  retired: "outline",
};

export function AssetCard({
  name,
  assetCode,
  category,
  location,
  status,
  serialNumber,
  actions,
  className,
  onClick,
}: AssetCardProps) {
  const content = (
    <CardContent className="flex items-start justify-between gap-4 p-4">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold">{name}</h3>
          <Badge variant={statusVariants[status]}>{status.replace("-", " ")}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">Asset ID: {assetCode}</p>
        {category && <p className="text-sm text-muted-foreground">{category}</p>}
        {serialNumber && (
          <p className="text-sm text-muted-foreground">Serial: {serialNumber}</p>
        )}
        {location && (
          <p className="text-sm text-muted-foreground">Location: {location}</p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </CardContent>
  );

  return (
    <Card className={cn("min-w-0", onClick && "cursor-pointer hover:bg-accent/40", className)}>
      {onClick ? (
        <button type="button" onClick={onClick} className="block w-full text-left" aria-label={`View asset ${name}`}>
          {content}
        </button>
      ) : content}
    </Card>
  );
}
