import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "../../utils/cn";

export interface FormErrorSummaryProps {
  errors: Array<string | null | undefined>;
  title?: string;
  className?: string;
}

export function FormErrorSummary({
  errors,
  title = "Please correct the following errors:",
  className,
}: FormErrorSummaryProps) {
  const visibleErrors = errors.filter(
    (error): error is string => Boolean(error?.trim()),
  );

  if (visibleErrors.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-destructive",
        className,
      )}
    >
      <div className="flex items-center gap-2 font-semibold">
        <AlertCircle className="size-4 shrink-0" />
        <span>{title}</span>
      </div>

      <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
        {visibleErrors.map((error, index) => (
          <li key={`${index}-${error}`}>{error}</li>
        ))}
      </ul>
    </div>
  );
}
