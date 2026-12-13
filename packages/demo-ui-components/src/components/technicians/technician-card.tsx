import * as React from "react";
import { Mail, Phone, Wrench } from "lucide-react";
import { cn } from "../../utils/cn";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";

export type TechnicianAvailability =
  | "available"
  | "busy"
  | "offline"
  | "on-leave";

export interface TechnicianCardProps {
  name: string;
  technicianCode?: string;
  email?: string;
  phone?: string;
  availability: TechnicianAvailability;
  skills?: string[];
  actions?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const availabilityVariants: Record<
  TechnicianAvailability,
  "default" | "secondary" | "destructive" | "outline"
> = {
  available: "default",
  busy: "secondary",
  offline: "outline",
  "on-leave": "destructive",
};

export function TechnicianCard({
  name,
  technicianCode,
  email,
  phone,
  availability,
  skills = [],
  actions,
  className,
  onClick,
}: TechnicianCardProps) {
  const content = (
    <CardContent className="flex items-start justify-between gap-4 p-4">
      <div className="min-w-0 space-y-3">
        <div>
          <h3 className="font-semibold">{name}</h3>
          {technicianCode && (
            <p className="text-xs text-muted-foreground">
              Technician ID: {technicianCode}
            </p>
          )}
        </div>

        <Badge variant={availabilityVariants[availability]}>
          {availability.replace("-", " ")}
        </Badge>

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

        {skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <Badge key={skill} variant="outline">
                <Wrench className="mr-1 size-3" />
                {skill}
              </Badge>
            ))}
          </div>
        )}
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
          aria-label={`View technician ${name}`}
        >
          {content}
        </button>
      ) : (
        content
      )}
    </Card>
  );
}
