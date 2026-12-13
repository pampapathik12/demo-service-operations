import * as React from "react";
import { cn } from "../../utils/cn";

export interface BarChartItem {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: BarChartItem[];
  valueFormatter?: (value: number) => string;
  className?: string;
  emptyMessage?: string;
}

export function BarChart({
  data,
  valueFormatter = (value) => String(value),
  className,
  emptyMessage = "No chart data available.",
}: BarChartProps) {
  const validData = data.filter(
    (item) => Number.isFinite(item.value) && item.value >= 0,
  );
  const maximum = Math.max(...validData.map((item) => item.value), 0);

  if (validData.length === 0) {
    return (
      <div className={cn("py-8 text-center text-sm text-muted-foreground", className)}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {validData.map((item, index) => {
        const width = maximum > 0 ? (item.value / maximum) * 100 : 0;

        return (
          <div key={`${item.label}-${index}`} className="space-y-1">
            <div className="flex justify-between gap-4 text-sm">
              <span className="truncate">{item.label}</span>
              <span className="font-medium tabular-nums">
                {valueFormatter(item.value)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${width}%` }}
                role="img"
                aria-label={`${item.label}: ${valueFormatter(item.value)}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
