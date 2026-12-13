import * as React from "react";
import { cn } from "../../utils/cn";

export interface ScheduleCalendarItem {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  technicianName?: string;
}

export interface ScheduleCalendarProps {
  items: ScheduleCalendarItem[];
  onSelectItem?: (item: ScheduleCalendarItem) => void;
  className?: string;
  emptyMessage?: string;
}

export function ScheduleCalendar({
  items,
  onSelectItem,
  className,
  emptyMessage = "No scheduled activities.",
}: ScheduleCalendarProps) {
  const grouped = items.reduce<Record<string, ScheduleCalendarItem[]>>((result, item) => {
    (result[item.date] ??= []).push(item);
    return result;
  }, {});

  const dates = Object.keys(grouped).sort((a, b) => a.localeCompare(b));

  if (dates.length === 0) {
    return (
      <div className={cn("rounded-lg border p-8 text-center text-sm text-muted-foreground", className)}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      {dates.map((date) => (
        <section key={date} className="space-y-2">
          <h3 className="border-b pb-2 text-sm font-semibold">{date}</h3>
          <div className="space-y-2">
            {grouped[date]
              .slice()
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={!onSelectItem}
                  onClick={() => onSelectItem?.(item)}
                  className="flex w-full flex-col gap-1 rounded-md border p-3 text-left transition-colors hover:bg-accent/40 disabled:cursor-default"
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {item.startTime}{item.endTime ? ` – ${item.endTime}` : ""}
                    {item.technicianName ? ` · ${item.technicianName}` : ""}
                  </span>
                </button>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
