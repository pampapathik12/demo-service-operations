
import type { Logger } from "pino";

import { getLogger } from "./logger-builder";
import type { LoggerContext } from "./logger.types";

/**
 * Creates a child logger containing request and operation context.
 *
 * The supplied context is attached to every log written
 * through the returned logger.
 */
export function createContextLogger(
  context: LoggerContext,
  parentLogger: Logger = getLogger(),
): Logger {
  const bindings: Record<string, unknown> = {
    ...context.additional,
  };

  if (context.requestId !== undefined) {
    bindings.requestId = context.requestId;
  }

  if (context.traceId !== undefined) {
    bindings.traceId = context.traceId;
  }

  if (context.spanId !== undefined) {
    bindings.spanId = context.spanId;
  }

  if (context.userId !== undefined) {
    bindings.userId = context.userId;
  }

  if (context.tenantId !== undefined) {
    bindings.tenantId = context.tenantId;
  }

  if (context.serviceName !== undefined) {
    bindings.serviceName = context.serviceName;
  }

  return parentLogger.child(bindings);
}
