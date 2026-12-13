import * as React from "react";
import { cn } from "../../utils/cn";

export interface TrendChartPoint {
  label: string;
  value: number;
}

export interface TrendChartProps {
  data: TrendChartPoint[];
  height?: number;
  lineColor?: string;
  className?: string;
  valueFormatter?: (value: number) => string;
  emptyMessage?: string;
}

export function TrendChart({
  data,
  height = 220,
  lineColor = "currentColor",
  className,
  valueFormatter = (value) => String(value),
  emptyMessage = "No trend data available.",
}: TrendChartProps) {
  const points = data.filter((point) => Number.isFinite(point.value));

  if (points.length === 0) {
    return (
      <div className={cn("py-8 text-center text-sm text-muted-foreground", className)}>
        {emptyMessage}
      </div>
    );
  }

  const width = 640;
  const padding = 28;
  const values = points.map((point) => point.value);
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum || 1;

  const coordinates = points.map((point, index) => ({
    x: points.length === 1
      ? width / 2
      : padding + (index / (points.length - 1)) * (width - padding * 2),
    y: height - padding - ((point.value - minimum) / range) * (height - padding * 2),
  }));

  const line = coordinates.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <div className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Trend chart"
        className="w-full overflow-visible"
      >
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="currentColor"
          opacity="0.2"
        />
        <polyline
          points={line}
          fill="none"
          stroke={lineColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {coordinates.map((point, index) => (
          <circle
            key={`${points[index].label}-${index}`}
            cx={point.x}
            cy={point.y}
            r="4"
            fill={lineColor}
          />
        ))}
      </svg>

      <div className="mt-2 flex justify-between gap-2 text-xs text-muted-foreground">
        <span>{points[0].label}</span>
        {points.length > 1 && <span>{points[points.length - 1].label}</span>}
      </div>

      <div className="mt-2 text-sm text-muted-foreground">
        Latest value: {valueFormatter(points[points.length - 1].value)}
      </div>
    </div>
  );
}
