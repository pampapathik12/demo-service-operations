import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "../../utils/cn";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  onSearchChange?: (value: string) => void;
  containerClassName?: string;
  showClearButton?: boolean;
}

export function SearchInput({
  value,
  defaultValue,
  onChange,
  onSearchChange,
  placeholder = "Search...",
  className,
  containerClassName,
  showClearButton = true,
  disabled,
  ...props
}: SearchInputProps) {
  const [internalValue, setInternalValue] = React.useState(
    String(value ?? defaultValue ?? ""),
  );

  const controlled = value !== undefined;
  const currentValue = controlled ? String(value) : internalValue;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;

    if (!controlled) {
      setInternalValue(nextValue);
    }

    onChange?.(event);
    onSearchChange?.(nextValue);
  }

  function handleClear() {
    if (!controlled) {
      setInternalValue("");
    }

    onSearchChange?.("");

    if (onChange) {
      const event = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>;

      onChange(event);
    }
  }

  return (
    <div className={cn("relative w-full max-w-sm", containerClassName)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="search"
        value={currentValue}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className={cn("pl-9", showClearButton && currentValue && "pr-10", className)}
        {...props}
      />

      {showClearButton && currentValue && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Clear search"
          disabled={disabled}
          onClick={handleClear}
          className="absolute right-1 top-1/2 size-8 -translate-y-1/2"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
