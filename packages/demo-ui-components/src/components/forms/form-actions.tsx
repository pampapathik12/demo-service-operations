import * as React from "react";
import { cn } from "../../utils/cn";
import { Button } from "../ui/button";

export interface FormActionsProps {
  onCancel?: () => void;
  cancelLabel?: string;
  submitLabel?: string;
  isSubmitting?: boolean;
  submitDisabled?: boolean;
  children?: React.ReactNode;
  className?: string;
}

export function FormActions({
  onCancel,
  cancelLabel = "Cancel",
  submitLabel = "Save changes",
  isSubmitting = false,
  submitDisabled = false,
  children,
  className,
}: FormActionsProps) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-2 border-t pt-4 sm:flex-row sm:justify-end",
        className,
      )}
    >
      {children}

      {onCancel && (
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {cancelLabel}
        </Button>
      )}

      <Button
        type="submit"
        disabled={submitDisabled || isSubmitting}
      >
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </div>
  );
}
