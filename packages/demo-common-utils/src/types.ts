
/**
 * Common types shared across the Service Operations workspace.
 */

export type Nullable<T> = T | null;

export type Optional<T> = T | undefined;

export type Maybe<T> = T | null | undefined;

export type Primitive =
  | string
  | number
  | boolean
  | bigint
  | symbol
  | null
  | undefined;

export type Dictionary<T = unknown> = Record<string, T>;

export type ID = string;

export type ISODateString = string;

export type SortDirection = "asc" | "desc";

export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export interface KeyValuePair<T = unknown> {
  key: string;
  value: T;
}

export interface DateRange {
  from: Date | null;
  to: Date | null;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface SortParams {
  sortBy: string;
  sortDirection: SortDirection;
}

export interface SearchParams {
  search?: string;
}

export interface BaseEntity {
  id: ID;
  createdAt: Date;
  updatedAt: Date;
}

export interface TimestampedEntity {
  createdAt: Date;
  updatedAt: Date;
}

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type ValueOf<T> = T[keyof T];

export type Awaitable<T> = T | Promise<T>;
