import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export interface CustomerDetailsProps {
  name: string;
  customerCode?: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  taxIdentifier?: string;
  className?: string;
}

export function CustomerDetails({
  name,
  customerCode,
  email,
  phone,
  company,
  address,
  taxIdentifier,
  className,
}: CustomerDetailsProps) {
  const details = [
    { label: "Customer ID", value: customerCode },
    { label: "Company", value: company },
    { label: "Email", value: email },
    { label: "Phone", value: phone },
    { label: "Address", value: address },
    { label: "Tax identifier", value: taxIdentifier },
  ].filter((item) => Boolean(item.value));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
      </CardHeader>
      <CardContent>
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
