export interface DateRangeValue {
  from?: Date;
  to?: Date;
}

export interface DashboardMetricData {
  id: string;
  label: string;
  value: string | number;
  description?: string;
  trend?: {
    value: number;
    direction: "up" | "down" | "neutral";
  };
}

export interface ChartPoint {
  label: string;
  value: number;
  category?: string;
}

export interface TablePagination {
  pageIndex: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface TableSort {
  field: string;
  direction: "asc" | "desc";
}

export interface AsyncDataState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export interface ComponentAction {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  destructive?: boolean;
}
