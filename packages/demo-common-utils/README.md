# demo-common-utils

Shared TypeScript utilities and infrastructure helpers for the Demo Service Operations monorepo.

This package provides framework-independent functionality that can be reused by the UI, authentication, JSON Schema form, and dashboard packages.

## Features

- Shared TypeScript types and constants
- Standard API response structures
- Application error types and error normalization
- OpenTelemetry tracing helpers
- Structured server-side logging with Pino
- Array, date, domain, number, object and string utilities
- Zod-based validation helpers
- Cryptographic hashing and secure token generation
- Pagination helpers
- Validated HTTP requests with timeout and error handling

## Requirements

- Node.js version compatible with the monorepo
- pnpm
- TypeScript

## Workspace installation

From the monorepo root:

```powershell
pnpm install
```

The package is available to other workspace packages through the `workspace:*` dependency declaration.

## Package imports

Import only the functionality needed by your application.

### Main exports

```typescript
import {
  successResponse,
  errorResponse,
  createPaginationMeta,
  normalizeError,
  formatDate,
  formatNumber,
} from "demo-common-utils";
```

### Types

```typescript
import type {
  BaseEntity,
  PaginationParams,
  SortParams,
  SearchParams,
} from "demo-common-utils/types";
```

### Constants

```typescript
import {
  HTTP_STATUS,
  PAGINATION_DEFAULTS,
  DATE_FORMATS,
} from "demo-common-utils/constants";
```

### Error handling

```typescript
import {
  AppError,
  normalizeError,
} from "demo-common-utils/errors";
```

### Crypto

```typescript
import {
  hashString,
  generateSecureToken,
  generateUUID,
} from "demo-common-utils/services/crypto";
```

General-purpose hashing is not password hashing. Use a dedicated password-hashing algorithm such as Argon2id or scrypt for passwords.

### Pagination

```typescript
import {
  normalizePagination,
  paginateArray,
} from "demo-common-utils/services/pagination";
```

### Safe Fetch

```typescript
import {
  safeFetch,
  safeFetchJson,
} from "demo-common-utils/utils/safe-fetch";
```

Example:

```typescript
interface ExternalCustomer {
  id: string;
  name: string;
}

const customer = await safeFetchJson<ExternalCustomer>(
  "https://api.example.com/customers/123",
  {
    timeoutMs: 5000,
    allowedHosts: ["api.example.com"],
  },
);
```

The generic type provides compile-time typing only. Validate untrusted API responses at runtime with an appropriate schema.

For server-side requests, use explicit hostname allowlists where possible and enforce network-level protections against SSRF and DNS rebinding.

### Logger

The logger is server-side functionality and should be imported through its dedicated subpath.

```typescript
import {
  getLogger,
  createContextLogger,
} from "demo-common-utils/logger";

const logger = getLogger();

logger.info("Application started");

const requestLogger = createContextLogger({
  requestId: "req-123",
  traceId: "trace-456",
  serviceName: "service-request",
});

requestLogger.info("Request processing started");
```

Avoid logging credentials, tokens, passwords or sensitive personal information. Redaction is a safeguard, not a substitute for careful logging.

## Source organization

```text
src/
├── constants.ts
├── index.ts
├── response.ts
├── tracing.ts
├── types.ts
├── errors/
├── logger/
├── services/
│   ├── crypto/
│   └── pagination/
└── utils/
    └── safe-fetch/
```

## Development commands

Run these commands from the monorepo root:

```powershell
pnpm --filter demo-common-utils typecheck
pnpm --filter demo-common-utils lint
pnpm --filter demo-common-utils format
```

The `typecheck` command verifies TypeScript types without emitting compiled files.

## Architecture boundaries

This package is intended for shared, framework-independent functionality.

It does not own:

- Next.js routes or application pages
- Prisma schemas or database migrations
- Application-specific business workflows
- React UI components
- Authentication provider configuration
- Environment secrets

Database access and application-specific integrations belong in their respective packages.

## Package exports

Public entry points are declared in `package.json`.

Use the declared package subpaths rather than importing internal source files from another package.

## Security considerations

- Never commit environment secrets.
- Do not use general-purpose SHA-256 hashing for password storage.
- Validate external data at runtime.
- Restrict server-side outbound requests.
- Avoid logging credentials and sensitive personal data.
- Treat normalized errors and response details carefully before exposing them to clients.
