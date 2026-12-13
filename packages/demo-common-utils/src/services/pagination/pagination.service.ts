
import { PAGINATION_DEFAULTS } from "../../constants";
import {
  createPaginationMeta,
  type PaginationMeta,
} from "../../response";

export interface PaginationOptions {
  page?: number;
  limit?: number;
  maxLimit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  meta: PaginationMeta;
}

export interface PaginationQuery {
  skip: number;
  take: number;
  page: number;
  limit: number;
}

export function normalizePagination(
  options: PaginationOptions = {},
): PaginationQuery {
  const requestedPage = options.page ?? PAGINATION_DEFAULTS.PAGE;
  const requestedLimit = options.limit ?? PAGINATION_DEFAULTS.LIMIT;
  const maxLimit = options.maxLimit ?? PAGINATION_DEFAULTS.MAX_LIMIT;

  const page = Number.isFinite(requestedPage)
    ? Math.max(1, Math.floor(requestedPage))
    : PAGINATION_DEFAULTS.PAGE;

  const safeMaxLimit =
    Number.isFinite(maxLimit) && maxLimit > 0
      ? Math.floor(maxLimit)
      : PAGINATION_DEFAULTS.MAX_LIMIT;

  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(1, Math.floor(requestedLimit)), safeMaxLimit)
    : PAGINATION_DEFAULTS.LIMIT;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
    take: limit,
  };
}

export function paginateArray<T>(
  items: T[],
  options: PaginationOptions = {},
): PaginatedResult<T> {
  const pagination = normalizePagination(options);
  const total = items.length;

  const paginatedItems = items.slice(
    pagination.skip,
    pagination.skip + pagination.take,
  );

  return {
    items: paginatedItems,
    meta: createPaginationMeta(
      pagination.page,
      pagination.limit,
      total,
    ),
  };
}

export function createPaginationMetaForQuery(
  total: number,
  options: PaginationOptions = {},
): PaginationMeta {
  const pagination = normalizePagination(options);

  return createPaginationMeta(
    pagination.page,
    pagination.limit,
    total,
  );
}
