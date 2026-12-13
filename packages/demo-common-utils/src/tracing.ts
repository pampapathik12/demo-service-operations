
import {
  context,
  propagation,
  trace,
  SpanStatusCode,
  type Context,
  type Span,
  type SpanOptions,
} from "@opentelemetry/api";

/**
 * Returns the current active span.
 */
export function getActiveSpan(): Span | undefined {
  return trace.getActiveSpan();
}

/**
 * Returns the current trace ID, if a valid span is active.
 */
export function getCurrentTraceId(): string | undefined {
  const spanContext = trace.getActiveSpan()?.spanContext();

  if (!spanContext || !trace.isSpanContextValid(spanContext)) {
    return undefined;
  }

  return spanContext.traceId;
}

/**
 * Returns the current span ID, if a valid span is active.
 */
export function getCurrentSpanId(): string | undefined {
  const spanContext = trace.getActiveSpan()?.spanContext();

  if (!spanContext || !trace.isSpanContextValid(spanContext)) {
    return undefined;
  }

  return spanContext.spanId;
}

/**
 * Runs a callback inside a tracing span.
 */
export async function withSpan<T>(
  name: string,
  callback: (span: Span) => Promise<T> | T,
  options?: SpanOptions,
): Promise<T> {
  const tracer = trace.getTracer("demo-common-utils");

  return tracer.startActiveSpan(name, options ?? {}, async (span) => {
    try {
      return await callback(span);
    } catch (error) {
      span.recordException(
        error instanceof Error ? error : new Error(String(error)),
      );
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error instanceof Error ? error.message : String(error),
      });
      throw error;
    } finally {
      span.end();
    }
  });
}

/**
 * Injects the current trace context into a carrier.
 */
export function injectTraceContext<T extends Record<string, string>>(
  carrier: T,
): T {
  propagation.inject(context.active(), carrier);
  return carrier;
}

/**
 * Extracts a tracing context from a carrier.
 */
export function extractTraceContext(
  carrier: Record<string, string>,
  parentContext: Context = context.active(),
): Context {
  return propagation.extract(parentContext, carrier);
}
