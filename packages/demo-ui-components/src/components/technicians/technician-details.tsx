import * as React from "react";
import { cn } from "../../utils/cn";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import type { TechnicianAvailability } from "./technician-card";
import { Badge } from "../ui/badge";

export interface TechnicianDetailsProps {
  name: string;
  technicianCode?: string;
  email?: string;
  phone?: string;
  availability: TechnicianAvailability;
  department?: string;
  experienceYears?: number;
  skills?: string[];
  className?: string;
}

export function TechnicianDetails({
  name,
  technicianCode,
  email,
  phone,
  availability,
  department,
  experienceYears,
  skills = [],
  className,
}: TechnicianDetailsProps) {
  const details = [
    { label: "Technician ID", value: technicianCode },
    { label: "Email", value: email },
    { label: "Phone", value: phone },
    { label: "Department", value: department },
    {
      label: "Experience",
      value:
        experienceYears !== undefined
          ? `${experienceYears} years`
          : undefined,
    },
  ].filter((item) => Boolean(item.value));

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <div>
          <Badge variant="outline">
            {availability.replace("-", " ")}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        <dl className="grid gap-4 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="min-w-0 space-y-1">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="break-words text-sm font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>

        {skills.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Skills and expertise</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
