import * as React from "react";
import { cn } from "../../utils/cn";

export interface FilterOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface FilterSelectProps {
  label?: string;
  value: string;
  options: FilterOption[];
  placeholder?: string;
  onValueChange: (value: string) => void;
  className?: string;
  disabled?: boolean;
  id?: string;
}

export function FilterSelect({
  label,
  value,
  options,
  placeholder = "All",
  onValueChange,
  className,
  disabled = false,
  id,
}: FilterSelectProps) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-foreground"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        value={value}
        disabled={disabled}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(
          "h-10 min-w-36 rounded-md border border-input bg-background px-3 py-2 text-sm",
          "text-foreground shadow-sm outline-none",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
        )}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
