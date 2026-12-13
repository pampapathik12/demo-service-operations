
import type { LoggerOptions } from "pino";

export type AppLogLevel =
  | "fatal"
  | "error"
  | "warn"
  | "info"
  | "debug"
  | "trace"
  | "silent";

export interface AppLoggerOptions {
  /** Logger name, such as demo-service-dashboard. */
  name?: string;

  /** Minimum log level to output. */
  level?: AppLogLevel;

  /** Enable or disable logging. */
  enabled?: boolean;

  /** Additional structured fields attached to every log. */
  base?: Record<string, unknown>;

  /** Fields that must be redacted from log records. */
  redact?: string[];
}

export interface LoggerContext {
  requestId?: string;
  traceId?: string;
  spanId?: string;
  userId?: string;
  tenantId?: string;
  serviceName?: string;
  additional?: Record<string, unknown>;
}

export type AppLoggerConfiguration = Pick<
  LoggerOptions,
  "timestamp" | "serializers"
>;
