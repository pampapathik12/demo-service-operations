import * as React from "react";
import { cn } from "../../utils/cn";

export interface PageContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "wide" | "full";
}

const sizeClasses = {
  default: "max-w-7xl",
  wide: "max-w-screen-2xl",
  full: "max-w-none",
};

export function PageContainer({
  size = "default",
  className,
  ...props
}: PageContainerProps) {
  return (
    <main
      className={cn(
        "mx-auto w-full px-4 py-6 sm:px-6 lg:px-8",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
