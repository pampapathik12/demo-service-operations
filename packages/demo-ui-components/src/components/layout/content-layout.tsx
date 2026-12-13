import * as React from "react";
import { cn } from "../../utils/cn";

export interface ContentLayoutProps
  extends React.HTMLAttributes<HTMLDivElement> {
  sidebar?: React.ReactNode;
  sidebarPosition?: "left" | "right";
  sidebarWidth?: string;
}

export function ContentLayout({
  sidebar,
  sidebarPosition = "left",
  sidebarWidth = "16rem",
  className,
  children,
  ...props
}: ContentLayoutProps) {
  const sidebarElement = sidebar ? (
    <aside
      className="min-w-0 shrink-0"
      style={{ width: sidebarWidth }}
    >
      {sidebar}
    </aside>
  ) : null;

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-6",
        sidebar && "lg:flex-row",
        className,
      )}
      {...props}
    >
      {sidebarPosition === "left" && sidebarElement}

      <section className="min-w-0 flex-1">
        {children}
      </section>

      {sidebarPosition === "right" && sidebarElement}
    </div>
  );
}
