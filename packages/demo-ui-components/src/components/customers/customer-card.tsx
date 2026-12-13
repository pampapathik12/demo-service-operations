import * as React from "react";
import { Mail, Phone } from "lucide-react";
import { cn } from "../../utils/cn";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";

export interface CustomerCardProps {
  name: string;
  email?: string;
  phone?: string;
  customerCode?: string;
  status?: "active" | "inactive" | "prospect";
  description?: string;
  actions?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function CustomerCard({
  name,
  email,
  phone,
  customerCode,
  status = "active",
  description,
  actions,
  className,
  onClick,
}: CustomerCardProps) {
  const content = (
    <CardContent className="flex items-start justify-between gap-4 p-4">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-semibold">{name}</h3>
          <Badge variant={status === "active" ? "default" : "secondary"}>
            {status}
          </Badge>
        </div>

        {customerCode && (
          <p className="text-xs text-muted-foreground">
            Customer ID: {customerCode}
          </p>
        )}

        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}

        <div className="space-y-1 text-sm text-muted-foreground">
          {email && (
            <p className="flex items-center gap-2 break-all">
              <Mail className="size-4 shrink-0" />
              {email}
            </p>
          )}
          {phone && (
            <p className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              {phone}
            </p>
          )}
        </div>
      </div>

      {actions && <div className="shrink-0">{actions}</div>}
    </CardContent>
  );

  return (
    <Card
      className={cn(
        "min-w-0",
        onClick && "cursor-pointer transition-colors hover:bg-accent/40",
        className,
      )}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="block w-full text-left"
          aria-label={`View customer ${name}`}
        >
          {content}
        </button>
      ) : (
        content
      )}
    </Card>
  );
}
