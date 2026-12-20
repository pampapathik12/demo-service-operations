# Demo Service Operations: Project Guide

This guide describes the five workspace packages, their declared dependencies,
source files, current implementation status, and development commands. It is a
snapshot of the repository, not a feature specification or proof that a package
is production-ready.

The file maps below cover project-authored source and package configuration.
They exclude installed dependencies (`node_modules`), build caches, generated
files and individual third-party dependency files. Files named `index.ts` are
barrel entry points that re-export items from their directory unless noted
otherwise.

## 1. Workspace structure

```text
demo-service-operations/
|-- .github/                     GitHub-related configuration, if present
|-- .husky/                      Git hooks and generated hook helpers
|-- .vscode/                     Shared editor configuration, if present
|-- packages/
|   |-- demo-nextgen-service-dashboard/  Next.js application
|   |-- demo-auth-core/                  Authentication building blocks
|   |-- demo-common-utils/               Shared infrastructure and helpers
|   |-- demo-ui-components/              Reusable React components
|   `-- demo-json-schema-form-react/      JSON Schema form library
|-- patches/                     Dependency patches, if present
|-- scripts/                     Workspace script location
|-- .gitignore                   Files excluded from Git
|-- package.json                 Workspace scripts and dependencies
|-- pnpm-lock.yaml               Resolved dependency versions
|-- pnpm-workspace.yaml          Includes packages/*
`-- PROJECT-GUIDE.md             This document
```

The root manifest requires Node.js `>=24.13.0` and declares `pnpm@10.0.0`.
Each workspace package is private. The four libraries expose TypeScript source
through their package manifests; their `build` scripts run `tsc --noEmit`.

## 2. Package dependencies

The arrows below mean **declared workspace dependency**, as listed in each
package's `package.json`. They do not prove that the dashboard currently imports
or uses the library at runtime.

```mermaid
flowchart TD
    D["demo-nextgen-service-dashboard"]
    A["demo-auth-core"]
    C["demo-common-utils"]
    U["demo-ui-components"]
    F["demo-json-schema-form-react"]

    D --> A
    D --> C
    D --> U
    D --> F
    A --> C
    F --> C
```

`demo-ui-components` declares no dependency on another workspace package.
The [root manifest](package.json) and each package manifest are the authoritative
source for exact versions, dependency categories and overrides; see also
[pnpm-lock.yaml](pnpm-lock.yaml) for resolved versions.

### External technology map

These are **declared dependencies**, not necessarily configured or used in the
running dashboard. Multiple packages can declare the same library.

```mermaid
flowchart LR
    D["Dashboard"] --> N["Next.js / React"]
    D --> P["Prisma / PostgreSQL adapter"]
    D --> S3["AWS S3 SDK"]
    D --> Charts["ECharts / Recharts"]
    D --> State["SWR / Zustand"]
    D --> OT["OpenTelemetry / Lumigo"]
    A["Auth core"] --> NextAuth["NextAuth / Auth.js"]
    A --> Jose["jose"]
    A --> Zod["Zod"]
    C["Common utilities"] --> Pino["Pino"]
    C --> OTel["OpenTelemetry API"]
    C --> Zod
    U["UI components"] --> React["React / React DOM"]
    U --> Radix["Radix UI"]
    U --> Tailwind["Tailwind CSS"]
    U --> Table["TanStack Table / dnd-kit"]
    F["Schema forms"] --> RHF["React Hook Form"]
    F --> AJV["AJV / ajv-formats"]
    F --> React
```

### Technology summary

| Area | Declared tools |
|---|---|
| Language and application | TypeScript, React, Next.js |
| Styling and UI | Tailwind CSS, Radix UI, Lucide, clsx, class-variance-authority, tailwind-merge |
| Forms and validation | React Hook Form, Zod, AJV, ajv-formats |
| Authentication | NextAuth v5 beta, jose, Nodemailer |
| Data and storage | Prisma, PostgreSQL adapter, AWS S3 SDK |
| Data display | TanStack Table, ECharts, Recharts |
| Client helpers | SWR, Zustand, dnd-kit, next-themes |
| Observability | Pino, OpenTelemetry, Lumigo |
| Tooling | pnpm, ESLint, Prettier, Husky, lint-staged, Commitlint, patch-package |

Database, object storage, email and telemetry packages are declared in manifests;
that alone does **not** establish working database schemas, services or deployed
integrations.

## 3. Implementation status

| Package | Evidence-based status |
|---|---|
| Dashboard | Starter application: root page, layout and global styles exist; inspected feature, API and service folders contain no source files. |
| Auth core | Reusable providers, authorization, session logic and interfaces exist. Application-specific authentication and persistence implementations must be supplied by a consuming application. |
| Common utilities | Substantial utility implementations and documentation exist; functional completeness is not established by inspection alone. |
| UI components | Many reusable components, hooks and styles exist; the dashboard does not yet demonstrate their integration. |
| JSON Schema forms | Form rendering, field registry, validation and widgets exist. The renderer explicitly reports tuple arrays and unsupported item types as unsupported. |

No project-owned `*.test.*` or `*.spec.*` files were found in the repository
search. This does not rule out other forms of testing. No build, type-check,
runtime, integration or accessibility test was completed for this guide, so
none of the packages should be called fully verified or production-ready.

**Correction to earlier diagrams:** dashboard feature folders and API folders
are planned structure, not implemented routes or proven request flows. Also,
the authentication package intentionally defines persistence interfaces; the
absence of a database adapter is an integration requirement rather than proof
that the reusable library is defective.

## 4. Dashboard application

[Package manifest](packages/demo-nextgen-service-dashboard/package.json) |
[Source](packages/demo-nextgen-service-dashboard/src)

The dashboard declares dependencies on all four other packages as well as
Next.js, React, Prisma, PostgreSQL adapter, S3 SDK, charts, forms, logging and
telemetry libraries. Its root page is still the Next.js starter page.

```mermaid
flowchart TD
    L["src/app/layout.tsx<br/>HTML shell, metadata, fonts"]
    P["src/app/page.tsx<br/>Starter home page"]
    CSS["src/app/globals.css<br/>Global styles"]
    Assets["public/<br/>Starter SVG assets"]
    Folders["Feature / API folders<br/>currently empty"]
    L --> CSS
    L --> P
    P --> Assets
```

The layout wraps the page through Next.js routing; the diagram is a framework
relationship, not a direct import from `layout.tsx` to `page.tsx`.

```text
packages/demo-nextgen-service-dashboard/
|-- .gitignore                    Package ignore rules
|-- AGENTS.md                     Next.js agent/upgrade guidance
|-- README.md                     Next.js starter instructions
|-- eslint.config.mjs             ESLint configuration
|-- next-env.d.ts                 Generated Next.js type references
|-- next.config.ts                Next.js and Turbopack options
|-- package.json                  Dependencies and package scripts
|-- pnpm-workspace.yaml           Package-level pnpm build settings
|-- tsconfig.json                 TypeScript settings and @/* alias
|-- public/
|   |-- file.svg                  Starter static image
|   |-- globe.svg                 Starter static image
|   |-- next.svg                  Next.js starter logo
|   |-- vercel.svg                Vercel starter logo
|   `-- window.svg                Starter static image
`-- src/
    |-- app/
    |   |-- layout.tsx            Root HTML layout, fonts and metadata
    |   |-- page.tsx              Default starter home page
    |   |-- globals.css           Root stylesheet
    |   |-- favicon.ico           Browser icon
    |   |-- (auth)/               Empty login and password route folders
    |   |-- (dashboard)/          Empty operational route folders
    |   `-- api/                  Empty API route folders
    |-- components/               Empty application component folders
    |-- config/                   Empty
    |-- hooks/                    Empty
    |-- lib/                      Empty
    |-- modules/                  Empty operational feature folders
    |-- providers/                Empty
    |-- services/                 Empty
    |-- stores/                   Empty
    `-- types/                    Empty
```

The empty dashboard and module folders are named `administration`, `assets`,
`customers`, `dashboard`, `inventory`, `maintenance`, `notifications`,
`reports`, `scheduling`, `service-requests`, `sla`, `technicians`, and
`work-orders`. Their existence does not create functional Next.js pages.

The root [package.json](package.json) references `scripts/release.js`, but the
inspected `scripts` directory contains no such file. Do not assume the release
command works without checking it.

## 5. Authentication core

[Package manifest](packages/demo-auth-core/package.json) |
[Source](packages/demo-auth-core/src)

The package declares `demo-common-utils`, NextAuth, jose, Zod, Inversify,
Nodemailer and related libraries. Next.js and React are peer dependencies.

```mermaid
flowchart TD
    API["src/index.ts<br/>Public exports"]
    Providers["auth/providers<br/>Credentials / GitHub / Google"]
    Callbacks["auth/callbacks<br/>JWT and session"]
    Schemas["schemas<br/>Input validation"]
    Session["session/services<br/>Session lifecycle"]
    Contracts["Repository interfaces<br/>Supplied by consumer"]
    Policies["permissions<br/>Authorization policies"]
    Types["types / entities<br/>Identity data"]
    API --> Providers
    API --> Callbacks
    API --> Session
    API --> Policies
    Providers --> Schemas
    Session --> Contracts
    Session --> Types
    Policies --> Types
```

```text
packages/demo-auth-core/
|-- .gitignore
|-- package.json                     Package exports and dependencies
|-- tsconfig.json                    TypeScript settings
`-- src/
    |-- index.ts                     Main package exports
    |-- auth/
    |   |-- index.ts
    |   |-- callbacks/
    |   |   |-- index.ts
    |   |   |-- jwt.callback.ts      JWT callback
    |   |   `-- session.callback.ts  Session callback
    |   `-- providers/
    |       |-- index.ts
    |       |-- credentials.provider.ts  Injected credential authenticator
    |       |-- github.provider.ts      GitHub OAuth provider factory
    |       `-- google.provider.ts      Google OAuth provider factory
    |-- constants/
    |   |-- auth.constants.ts        Authentication constants
    |   `-- index.ts
    |-- entities/
    |   |-- auth-identity.entity.ts  Identity entity and validation
    |   `-- index.ts
    |-- errors/
    |   |-- auth.error.ts            Authentication error definitions
    |   `-- index.ts
    |-- permissions/
    |   |-- authorization.service.ts  Authorization service
    |   |-- index.ts
    |   |-- policies/
    |   |   |-- active-user.policy.ts
    |   |   |-- authorization-policy.interface.ts
    |   |   |-- require-permission.policy.ts
    |   |   |-- require-role.policy.ts
    |   |   `-- index.ts
    |   `-- roles/
    |       |-- role.types.ts        Role types
    |       `-- index.ts
    |-- repositories/
    |   |-- index.ts
    |   `-- interfaces/
    |       |-- auth-identity.repository.interface.ts  Identity persistence contract
    |       `-- index.ts
    |-- schemas/
    |   |-- auth.schema.ts           Authentication validation schemas
    |   `-- index.ts
    |-- services/
    |   |-- index.ts
    |   `-- interfaces/
    |       |-- auth.service.interface.ts  Authentication service contract
    |       `-- index.ts
    |-- session/
    |   |-- index.ts
    |   |-- interfaces/
    |   |   |-- session.repository.interface.ts  Session persistence contract
    |   |   |-- session.service.interface.ts     Session service contract
    |   |   `-- index.ts
    |   `-- services/
    |       |-- session-token.ts     Session token helpers
    |       |-- session.service.ts   Create, look up and revoke sessions
    |       `-- index.ts
    `-- types/
        |-- auth.types.ts            Authentication and authorization types
        `-- index.ts
```

## 6. Common utilities

[Package manifest](packages/demo-common-utils/package.json) |
[README](packages/demo-common-utils/README.md)

Dependencies include OpenTelemetry API, Day.js, Lodash, ms, Pino and Zod.
The logger has its own public subpath instead of being exported by the main
entry point.

```mermaid
flowchart TD
    C["demo-common-utils"]
    C --> T["types / constants"]
    C --> R["responses / errors"]
    C --> U["general utilities / safe fetch"]
    C --> S["crypto / pagination"]
    C --> O["tracing"]
    Log["logger subpath"] --> P["Pino"]
```

```text
packages/demo-common-utils/
|-- .gitignore
|-- README.md                        Usage and architecture notes
|-- package.json                     Exports, dependencies and scripts
|-- tsconfig.json                    TypeScript configuration
`-- src/
    |-- index.ts                     Main public exports
    |-- constants.ts                 Shared constants
    |-- response.ts                  Response and pagination metadata helpers
    |-- tracing.ts                   OpenTelemetry helpers
    |-- types.ts                     Shared interfaces and types
    |-- errors/
    |   |-- codes.ts                 Error codes
    |   |-- custom-error.ts          Application errors and normalization
    |   `-- index.ts
    |-- logger/
    |   |-- context-logger.ts        Contextual logger helpers
    |   |-- logger-builder.ts        Pino logger construction
    |   |-- logger.types.ts          Logger types
    |   |-- logger.md                Logger documentation
    |   `-- index.ts
    |-- services/
    |   |-- index.ts
    |   |-- crypto/
    |   |   |-- crypto.fn.ts         Cryptographic utility functions
    |   |   |-- crypto.service.ts    Crypto service
    |   |   |-- crypto.type.ts       Crypto types
    |   |   `-- index.ts
    |   `-- pagination/
    |       |-- pagination.service.ts  Pagination operations
    |       `-- index.ts
    `-- utils/
        |-- array.ts                 Array helpers
        |-- date.ts                  Date helpers
        |-- domain.ts                Domain helpers
        |-- number.ts                Number helpers
        |-- object.ts                Object helpers
        |-- string.ts                String helpers
        |-- utils.ts                 General utility functions
        |-- validation.ts            Validation helpers
        |-- index.ts
        `-- safe-fetch/
            |-- safe-fetch.ts        Validated fetch and JSON helpers
            |-- types.ts             Request options and error type
            `-- index.ts
```

For safe-fetch limitations and deployment guidance, consult the
[package README](packages/demo-common-utils/README.md); URL validation alone
is not a substitute for network-level outbound request controls.

## 7. Reusable UI components

[Package manifest](packages/demo-ui-components/package.json) |
[Source](packages/demo-ui-components/src)

This package declares React, React DOM and Tailwind CSS as peers and provides
Radix-based primitives, domain components, providers, hooks and utilities.

```mermaid
flowchart TD
    UI["src/index.ts<br/>Public package entry"]
    Components["components/index.ts<br/>UI and domain exports"]
    Hooks["hooks"]
    Providers["providers"]
    Utils["utils"]
    Styles["styles<br/>separate package subpath"]
    UI --> Components
    UI --> Hooks
    UI --> Providers
    UI --> Utils
    Components --> Primitive["ui primitives"]
    Components --> Domains["domain components"]
```

```text
packages/demo-ui-components/
|-- .gitignore
|-- package.json                     Exports, dependencies and scripts
|-- postcss.config.mjs               PostCSS plugins
|-- tailwind.config.ts               Tailwind theme and content paths
|-- tsconfig.json                    TypeScript configuration
`-- src/
    |-- index.ts                     Main package entry
    |-- components/
    |   |-- index.ts                 Component exports
    |   |-- assets/
    |   |   |-- asset-card.tsx       Asset card
    |   |   |-- asset-details.tsx    Asset details
    |   |   |-- asset-status.tsx     Asset status
    |   |   `-- index.ts
    |   |-- breadcrumb/
    |   |   |-- breadcrumb.tsx       Breadcrumb navigation
    |   |   `-- index.ts
    |   |-- charts/
    |   |   |-- bar-chart.tsx        Bar chart
    |   |   |-- chart-card.tsx       Chart container
    |   |   |-- trend-chart.tsx      Trend chart
    |   |   `-- index.ts
    |   |-- common/
    |   |   |-- empty-state.tsx      Empty state
    |   |   |-- loading-state.tsx    Loading state
    |   |   `-- index.ts
    |   |-- customers/
    |   |   |-- customer-card.tsx    Customer card
    |   |   |-- customer-details.tsx Customer details
    |   |   |-- customer-summary.tsx Customer summary
    |   |   `-- index.ts
    |   |-- dashboard/
    |   |   |-- dashboard-grid.tsx   Responsive dashboard grid
    |   |   |-- dashboard-section.tsx Dashboard section
    |   |   |-- stat-card.tsx        Statistic card
    |   |   `-- index.ts
    |   |-- data-table/
    |   |   |-- data-table.tsx       Reusable table
    |   |   |-- data-table-toolbar.tsx Table toolbar
    |   |   `-- index.ts
    |   |-- feedback/
    |   |   |-- alert-dialog.tsx     Confirmation dialog primitives
    |   |   |-- alert.tsx            Alert
    |   |   `-- index.ts
    |   |-- filters/
    |   |   |-- filter-bar.tsx       Filter container
    |   |   |-- filter-select.tsx    Select filter
    |   |   |-- search-input.tsx     Search input
    |   |   `-- index.ts
    |   |-- forms/
    |   |   |-- form-actions.tsx     Form action container
    |   |   |-- form-error-summary.tsx Form errors
    |   |   |-- form-field-wrapper.tsx Field wrapper
    |   |   |-- form-section.tsx     Form section
    |   |   `-- index.ts
    |   |-- inventory/
    |   |   |-- inventory-item-card.tsx Inventory item card
    |   |   |-- stock-level.tsx      Stock quantity display
    |   |   |-- stock-status.tsx     Stock status badge
    |   |   `-- index.ts
    |   |-- layout/
    |   |   |-- app-header.tsx       Application header
    |   |   |-- content-layout.tsx   Content layout
    |   |   |-- page-container.tsx   Page container
    |   |   |-- page-header.tsx      Page header
    |   |   `-- index.ts
    |   |-- maintenance/
    |   |   |-- maintenance-card.tsx Maintenance card
    |   |   |-- maintenance-details.tsx Maintenance details
    |   |   |-- maintenance-status.tsx Maintenance status
    |   |   `-- index.ts
    |   |-- navigation/
    |   |   |-- dropdown-menu.tsx    Dropdown menu
    |   |   |-- tabs.tsx             Tab controls
    |   |   `-- index.ts
    |   |-- notifications/
    |   |   |-- notification-item.tsx Notification item
    |   |   |-- notification-list.tsx Notification list
    |   |   `-- index.ts
    |   |-- reports/
    |   |   |-- report-card.tsx      Report card
    |   |   |-- report-metric.tsx    Report metric
    |   |   `-- index.ts
    |   |-- scheduling/
    |   |   |-- schedule-calendar.tsx Schedule calendar
    |   |   |-- schedule-card.tsx    Schedule card
    |   |   |-- schedule-status.tsx  Schedule status
    |   |   `-- index.ts
    |   |-- service-requests/
    |   |   |-- service-request-card.tsx Request card
    |   |   |-- service-request-details.tsx Request details
    |   |   |-- service-request-priority.tsx Priority display
    |   |   `-- index.ts
    |   |-- sla/
    |   |   |-- sla-indicator.tsx    SLA indicator
    |   |   |-- sla-progress.tsx     SLA progress
    |   |   |-- sla-status-card.tsx  SLA status card
    |   |   `-- index.ts
    |   |-- status/
    |   |   |-- status-badge.tsx     General status badge
    |   |   `-- index.ts
    |   |-- technicians/
    |   |   |-- technician-availability.tsx Availability display
    |   |   |-- technician-card.tsx  Technician card
    |   |   |-- technician-details.tsx Technician details
    |   |   `-- index.ts
    |   |-- tenant-layout/
    |   |   |-- tenant-layout.tsx    Tenant page layout
    |   |   `-- index.ts
    |   |-- ui/
    |   |   |-- badge.tsx            Badge primitive
    |   |   |-- button.tsx           Button primitive
    |   |   |-- card.tsx             Card primitive
    |   |   |-- checkbox.tsx         Checkbox primitive
    |   |   |-- form.tsx             Form primitives
    |   |   |-- input.tsx            Input primitive
    |   |   |-- label.tsx            Label primitive
    |   |   |-- select.tsx           Select primitive
    |   |   |-- separator.tsx        Separator primitive
    |   |   |-- switch.tsx           Switch primitive
    |   |   |-- textarea.tsx         Textarea primitive
    |   |   `-- index.ts
    |   `-- work-orders/
    |       |-- work-order-card.tsx  Work order card
    |       |-- work-order-details.tsx Work order details
    |       |-- work-order-status.tsx Work order status
    |       `-- index.ts
    |-- hooks/
    |   |-- use-debounce.ts          Debounced value
    |   |-- use-local-storage.ts     Local-storage state
    |   |-- use-media-query.ts       Media-query state
    |   |-- use-mobile.ts            Mobile detection
    |   |-- use-mounted.ts           Mounted state
    |   |-- use-on-click-outside.ts  Outside-click handler
    |   |-- use-previous.ts          Previous value
    |   |-- use-toggle.ts            Boolean toggle
    |   `-- index.ts
    |-- providers/
    |   |-- theme-provider.tsx       Theme provider
    |   |-- ui-provider.tsx          UI provider
    |   `-- index.ts
    |-- styles/
    |   |-- globals.css              Global CSS
    |   |-- index.css                Styles entry
    |   `-- theme.css                Theme CSS
    |-- types/
    |   |-- common.types.ts          Shared UI types
    |   |-- extended.types.ts        Extended UI types
    |   `-- index.ts
    `-- utils/
        |-- cn.ts                    CSS class-name helper
        |-- copy-to-clipboard.ts     Clipboard helper
        |-- format-date.ts           Date formatting
        |-- format-file-size.ts      File-size formatting
        |-- format-number.ts         Number formatting
        |-- format-string.ts         String formatting
        |-- get-initials.ts          Initials helper
        `-- index.ts
```

## 8. JSON Schema React forms

[Package manifest](packages/demo-json-schema-form-react/package.json) |
[Source](packages/demo-json-schema-form-react/src)

The package declares React Hook Form, AJV, ajv-formats, Radix UI, Zod and
`demo-common-utils`; React and React DOM are peers.

```mermaid
flowchart TD
    Form["json-schema-form.tsx"]
    Hook["use-json-schema-form.ts"]
    Renderer["json-schema-field-renderer.tsx"]
    Validation["schema-validator.ts"]
    Registry["field-registry.ts"]
    Widgets["widget-registry.ts"]
    Visibility["visibility.ts"]
    Resolver["field-type-resolver.ts"]
    Form --> Hook
    Form --> Renderer
    Hook --> Validation
    Renderer --> Registry
    Renderer --> Widgets
    Renderer --> Visibility
    Renderer --> Resolver
```

```text
packages/demo-json-schema-form-react/
|-- .gitignore
|-- README.md                        Currently contains only "True"
|-- package.json                     Exports, dependencies and scripts
|-- tsconfig.json                    TypeScript configuration
`-- src/
    |-- index.ts                     Main package exports
    |-- components/
    |   |-- index.ts
    |   `-- json-schema-form/
    |       |-- index.ts
    |       |-- json-schema-form.tsx Main form component
    |       `-- json-schema-field-renderer.tsx Schema field rendering
    |-- fields/
    |   |-- checkbox-field.tsx       Checkbox input
    |   |-- date-field.tsx           Date input
    |   |-- email-field.tsx          Email input
    |   |-- field-registry.ts        Field-component registry
    |   |-- field-utils.tsx          Shared field helpers
    |   |-- hidden-field.tsx         Hidden input
    |   |-- number-field.tsx         Number input
    |   |-- password-field.tsx       Password input
    |   |-- radio-field.tsx          Radio input
    |   |-- select-field.tsx         Select input
    |   |-- text-field.tsx           Text input
    |   |-- textarea-field.tsx       Multiline input
    |   `-- index.ts
    |-- hooks/
    |   |-- use-json-schema-form.ts  React Hook Form and validation integration
    |   `-- index.ts
    |-- lib/
    |   |-- field-type-resolver.ts   Resolve field types from schema
    |   |-- schema-validator.ts      AJV validation and error mapping
    |   |-- visibility.ts            Field visibility logic
    |   |-- widget-registry.ts       Custom-widget registry
    |   `-- index.ts
    |-- types/
    |   |-- field.types.ts           Field contracts
    |   |-- form.types.ts            Form contracts
    |   |-- json-schema.types.ts     JSON Schema types
    |   |-- validation.types.ts      Validation result types
    |   |-- widget.types.ts          Widget contracts
    |   `-- index.ts
    `-- widgets/
        |-- priority-widget.tsx      Example priority widget
        |-- register-example-widgets.ts Example registration
        `-- index.ts
```

## 9. Development commands

From the workspace root, after installing dependencies:

```powershell
pnpm install
pnpm dev
pnpm build
pnpm typecheck
pnpm --filter demo-auth-core typecheck
pnpm --filter demo-common-utils typecheck
pnpm --filter demo-ui-components typecheck
pnpm --filter demo-json-schema-form-react typecheck
```

The root `build` and `typecheck` scripts target the dashboard; they are not
evidence that every workspace package has been checked independently. The
dashboard manifest also declares Prisma commands, but their presence does not
prove that a Prisma schema, database or credentials are configured.

## 10. Suggested next steps

1. Define desired dashboard features and implement actual routes and APIs.
2. Provide application-specific identity and session persistence adapters and
   connect authentication to the dashboard.
3. Configure and verify any required database and external-service integrations.
4. Integrate and exercise shared UI and schema-form components in real screens.
5. Add focused unit, integration and end-to-end tests, then run each package's
   type-check and appropriate builds.
6. Replace starter dashboard metadata and improve package documentation.
