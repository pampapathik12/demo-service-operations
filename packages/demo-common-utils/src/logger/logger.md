
# Common Logger

The common logger provides structured server-side logging using Pino.

## Features

- Structured JSON logging
- Configurable log levels
- Child logger support
- Request and trace context
- Sensitive-field redaction

## Import

```typescript
import {
  createLogger,
  getLogger,
  createContextLogger,
} from "demo-common-utils/logger";
```

## Create a logger

```typescript
const logger = createLogger({
  name: "service-dashboard",
  level: "debug",
});
```

## Use the default logger

```typescript
const logger = getLogger();

logger.info("Application started");
logger.error("Application error");
```

## Create a contextual logger

```typescript
const logger = createContextLogger({
  requestId: "req-123",
  traceId: "trace-456",
  serviceName: "service-request",
});

logger.info("Request processing started");
```

## Security

The logger redacts common sensitive fields such as passwords,
access tokens, refresh tokens, API keys and authorization headers.

Do not log secrets or sensitive personal information.
