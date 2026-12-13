import type * as React from "react";

export type ComponentSize = "sm" | "default" | "lg";

export type ComponentVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
  | "link";

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface IconProps {
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export interface LoadingProps {
  isLoading?: boolean;
  loadingText?: string;
}

export interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export interface SelectOption<TValue extends string = string> {
  label: string;
  value: TValue;
  disabled?: boolean;
  description?: string;
}

export interface LabelValue<TValue = React.ReactNode> {
  label: string;
  value: TValue;
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface SortState {
  id: string;
  desc: boolean;
}

export interface FilterOption {
  label: string;
  value: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
  children?: NavigationItem[];
}

export interface StatusOption<TStatus extends string = string> {
  label: string;
  value: TStatus;
  description?: string;
}
