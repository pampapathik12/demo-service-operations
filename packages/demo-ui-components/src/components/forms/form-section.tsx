import * as React from "react";
import { cn } from "../../utils/cn";

export interface FormSectionProps
  extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function FormSection({
  title,
  description,
  children,
  className,
  ...props
}: FormSectionProps) {
  return (
    <fieldset
      className={cn("space-y-4 rounded-lg border p-5", className)}
      {...props}
    >
      <legend className="px-2 text-base font-semibold">{title}</legend>

      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}

      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}
