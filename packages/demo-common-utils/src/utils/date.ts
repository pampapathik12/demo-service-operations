
import dayjs from "dayjs";
import { DATE_FORMATS } from "../constants";

export function formatDate(
  value: Date | string | number | null | undefined,
  format: string = DATE_FORMATS.DISPLAY_DATE,
): string {
  if (value === null || value === undefined) {
    return "";
  }

  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format(format) : "";
}

export function formatDateTime(
  value: Date | string | number | null | undefined,
): string {
  return formatDate(value, DATE_FORMATS.DISPLAY_DATE_TIME);
}

export function isValidDate(value: unknown): boolean {
  if (
    !(value instanceof Date) &&
    typeof value !== "string" &&
    typeof value !== "number"
  ) {
    return false;
  }

  return dayjs(value).isValid();
}

export function toISOString(
  value: Date | string | number,
): string | null {
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.toISOString() : null;
}

export function isDateBefore(
  first: Date | string,
  second: Date | string,
): boolean {
  return dayjs(first).isBefore(dayjs(second));
}

export function isDateAfter(
  first: Date | string,
  second: Date | string,
): boolean {
  return dayjs(first).isAfter(dayjs(second));
}

export function getStartOfDay(value: Date | string = new Date()): Date {
  return dayjs(value).startOf("day").toDate();
}

export function getEndOfDay(value: Date | string = new Date()): Date {
  return dayjs(value).endOf("day").toDate();
}
