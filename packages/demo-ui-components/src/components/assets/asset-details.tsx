import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import type { AssetStatus } from "./asset-card";

export interface AssetDetailsProps {
  name: string;
  assetCode: string;
  status: AssetStatus;
  category?: string;
  manufacturer?: string;
  model?: string;
  serialNumber?: string;
  location?: string;
  purchaseDate?: string;
  warrantyExpiry?: string;
  className?: string;
}

export function AssetDetails({
  name,
  assetCode,
  status,
  category,
  manufacturer,
  model,
  serialNumber,
  location,
  purchaseDate,
  warrantyExpiry,
  className,
}: AssetDetailsProps) {
  const details = [
    ["Asset ID", assetCode],
    ["Category", category],
    ["Manufacturer", manufacturer],
    ["Model", model],
    ["Serial number", serialNumber],
    ["Location", location],
    ["Purchase date", purchaseDate],
    ["Warranty expiry", warrantyExpiry],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <Badge variant="outline" className="w-fit">{status.replace("-", " ")}</Badge>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="space-y-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="break-words text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
