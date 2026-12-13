import * as React from "react";
import { Badge } from "../ui/badge";
import type { TechnicianAvailability } from "./technician-card";

export interface TechnicianAvailabilityBadgeProps {
  availability: TechnicianAvailability;
}

const variants: Record<
  TechnicianAvailability,
  "default" | "secondary" | "destructive" | "outline"
> = {
  available: "default",
  busy: "secondary",
  offline: "outline",
  "on-leave": "destructive",
};

export function TechnicianAvailabilityBadge({
  availability,
}: TechnicianAvailabilityBadgeProps) {
  const label = availability
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  return <Badge variant={variants[availability]}>{label}</Badge>;
}
