import * as React from "react";
import { cn } from "../../utils/cn";

export interface TenantNavigationItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
  badge?: string | number;
  disabled?: boolean;
}

export interface TenantLayoutProps {
  tenantName: string;
  tenantLogo?: React.ReactNode;
  navigation?: TenantNavigationItem[];
  header?: React.ReactNode;
  headerActions?: React.ReactNode;
  sidebarFooter?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  sidebarClassName?: string;
  contentClassName?: string;
  sidebarWidth?: string;
}

export function TenantLayout({
  tenantName,
  tenantLogo,
  navigation = [],
  header,
  headerActions,
  sidebarFooter,
  children,
  className,
  sidebarClassName,
  contentClassName,
  sidebarWidth = "16rem",
}: TenantLayoutProps) {
  return (
    <div
      className={cn(
        "flex min-h-screen w-full bg-background text-foreground",
        className,
      )}
    >
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r bg-card md:flex",
          sidebarClassName,
        )}
        style={{ width: sidebarWidth }}
      >
        <div className="flex h-16 items-center gap-3 border-b px-5">
          {tenantLogo && (
            <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-md">
              {tenantLogo}
            </div>
          )}

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{tenantName}</p>
            <p className="text-xs text-muted-foreground">
              Service Operations
            </p>
          </div>
        </div>

        <nav
          aria-label="Tenant navigation"
          className="flex-1 space-y-1 overflow-y-auto p-3"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.disabled ? undefined : item.href}
              aria-current={item.active ? "page" : undefined}
              aria-disabled={item.disabled || undefined}
              className={cn(
                "flex min-h-10 items-center gap-3 rounded-md px-3 py-2",
                "text-sm font-medium transition-colors",
                item.active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                item.disabled && "pointer-events-none opacity-50",
              )}
            >
              {item.icon && (
                <span className="flex size-5 shrink-0 items-center justify-center">
                  {item.icon}
                </span>
              )}

              <span className="min-w-0 flex-1 truncate">{item.label}</span>

              {item.badge !== undefined && (
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
                  {item.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        {sidebarFooter && (
          <div className="border-t p-3">{sidebarFooter}</div>
        )}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {(header || headerActions) && (
          <header className="flex min-h-16 items-center justify-between gap-4 border-b bg-background px-4 md:px-6">
            <div className="min-w-0 flex-1">{header}</div>

            {headerActions && (
              <div className="flex shrink-0 items-center gap-2">
                {headerActions}
              </div>
            )}
          </header>
        )}

        <main className={cn("min-w-0 flex-1 p-4 md:p-6", contentClassName)}>
          {children}
        </main>
      </div>
    </div>
  );
}
