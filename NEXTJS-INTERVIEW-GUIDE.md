# Next.js Interview Questions and Answers

This guide covers all 48 requested topics, from beginner to production. Each
topic has three interview questions with explanations and practical examples.
Unless stated otherwise, the answers describe the **App Router**.

## Important version and project notes

- Next.js behavior changes between versions. Check the documentation for the
  version installed by your application.
- In Next.js 16, `middleware.ts` is renamed and deprecated in favor of
  `proxy.ts`. Both terms appear below to help with older interview material.
- This repository's dashboard enables `cacheComponents: true` and
  `partialPrefetching: true` in `next.config.ts`. Caching and rendering answers
  therefore distinguish Cache Components from the previous caching model.
- The dashboard currently has a starter page. Database, authentication and
  service examples below are **design examples**, not claims that those
  integrations are already implemented in the dashboard.
- Examples refer to a service-operations application with work orders,
  technicians and customers.

## Beginner

### 1. What is Next.js?

**Q1. What is Next.js, and how does it relate to React?**  
Next.js is a framework for building React applications. React provides the
component model; Next.js adds features such as file-based routing, server
rendering, route handlers, asset optimization and deployment tooling.

**Q2. Why use Next.js instead of a client-only React application?**  
Next.js can render appropriate content on the server, keep sensitive operations
on the server and combine frontend and backend functionality in one project.
The best choice still depends on the application's requirements.

**Q3. Is Next.js only a backend framework?**  
No. It handles both React UI and server-side functionality. For example, a work
order page can render React components and call server-side data access code.

### 2. `create-next-app`

**Q4. What does `create-next-app` do?**  
It scaffolds a new Next.js project with a starter structure and selected
configuration. Depending on the prompts and version, options can include
TypeScript, ESLint, Tailwind CSS and the App Router.

**Q5. How do you create a new application?**  
Run a supported command such as `pnpm create next-app my-app` and follow the
prompts. Review the generated manifest and configuration before using it as a
production template.

**Q6. Does scaffolding create your business features?**  
No. It creates a starting point. Customer management, authorization, database
models and work-order workflows still need to be designed and implemented.

### 3. App Router structure

**Q7. What is the App Router?**  
The App Router uses the `app` directory and filesystem conventions to define
routes, layouts, loading states and route handlers.

**Q8. What is a route segment?**  
A segment is part of the route hierarchy, usually represented by a folder. For
example, `app/customers/page.tsx` maps to `/customers`.

**Q9. Does creating a folder automatically create a working page?**  
No. A page requires the appropriate route file, such as `page.tsx`. An empty
folder is only structure.

### 4. Page components

**Q10. What is `page.tsx`?**  
It is a special App Router file that defines UI for a route segment. Its default
export is the page component.

**Q11. Are page components Server Components by default?**  
Yes, in the App Router they are Server Components unless placed behind a
`'use client'` boundary. Server Components can call appropriate server-side
data-access code.

**Q12. How would you create a work-order detail page?**  
Place a page in `app/work-orders/[id]/page.tsx`, read the route parameter,
authenticate and authorize access, fetch the requested record and render it.

### 5. Layout components

**Q13. What is a layout?**  
A layout is shared UI around one or more pages, defined using `layout.tsx`.
Examples include a header, sidebar and a content region.

**Q14. What does the root layout contain?**  
The root layout defines the application's outer HTML structure, including
`<html>` and `<body>`, and renders its `children`.

**Q15. How does a layout differ from a page?**  
A page represents a specific route's content; a layout wraps pages and nested
layouts. Shared layouts are preserved across relevant client-side navigation.

### 6. Link navigation

**Q16. What is `next/link`?**  
It is Next.js's navigation component for links. It supports client-side
navigation and framework-managed prefetching where applicable.

**Q17. Why use `Link` for internal navigation?**  
It integrates with Next.js routing and can avoid a full document reload. Use a
normal external link when navigating outside the application.

**Q18. How should a work-order list link to a detail page?**  
Render a link whose `href` contains the record's stable ID, such as
`/work-orders/123`. The destination must still authorize access to that ID.

### 7. Image optimization

**Q19. What does `next/image` provide?**  
It provides an image component with features such as resizing, optimization
and layout-aware rendering, subject to the deployment configuration.

**Q20. Why specify image dimensions or an appropriate fill layout?**  
The browser can reserve space before the image loads, reducing unexpected
layout shifts. The chosen dimensions must match the intended design.

**Q21. How are remote images controlled?**  
Configure allowed remote image sources using the supported Next.js image
configuration, such as `remotePatterns`. Only allow sources the application
actually needs.

### 8. Fonts with `next/font`

**Q22. What is `next/font`?**  
It is Next.js's font integration for loading and optimizing supported Google
and local fonts.

**Q23. How are fonts applied to a page?**  
Import and configure the font, then apply its generated class or CSS variable
to the relevant element, often in the root layout.

**Q24. What fonts does this dashboard's root layout configure?**  
The current starter layout configures Geist and Geist Mono. This is existing
starter configuration, not a completed application design system.

### 9. Static rendering

**Q25. What is static rendering?**  
It is generating reusable output ahead of individual requests when the route
and its data permit it. This can make shared content fast to serve.

**Q26. Give a suitable example of static content.**  
A public documentation page or a catalog description that changes infrequently
can often be prerendered and cached with an appropriate refresh policy.

**Q27. Is static rendering safe for every authenticated page?**  
No. Private data must not be shared across users. Carefully separate public
cached output from request-specific, authorized content.

### 10. Dynamic rendering

**Q28. What is dynamic rendering?**  
It is rendering content using information or data that must be resolved at
request time, such as a user's session or current request headers.

**Q29. When would a service dashboard need request-time rendering?**  
When its content depends on the signed-in user, tenant or current request. The
server must still enforce authorization for every data access.

**Q30. Does dynamic rendering mean nothing on the page can be cached?**  
No. Depending on the Next.js version and caching model, reusable data or UI can
be cached while request-specific parts remain dynamic.

### 11. Loading UI

**Q31. What is `loading.tsx`?**  
It defines loading UI for a route segment and uses React Suspense to show a
fallback while supported content is loading.

**Q32. What should a good loading state communicate?**  
It should show that work is in progress without implying the request succeeded.
Use accessible status text and a layout that minimizes disruptive shifts.

**Q33. Can you use more than one loading boundary?**  
Yes. Nested Suspense boundaries can show separate fallbacks for parts of a
page, allowing independent sections to become visible as they are ready.

### 12. Error boundaries

**Q34. What is `error.tsx` in the App Router?**  
It defines an error boundary for a route segment and its descendants. It is a
Client Component and can offer recovery UI.

**Q35. Should an error UI expose stack traces to users?**  
No. Show a helpful, safe message and log diagnostic information on the server
without exposing secrets or sensitive internal details.

**Q36. Do error boundaries replace server-side error handling?**  
No. Server actions, route handlers and services still need appropriate validation,
logging and error responses. Error boundaries have defined scope and limitations.

### 13. Environment variables

**Q37. What are environment variables used for?**  
They configure deployment-specific values such as database connection
information, public endpoints and feature settings.

**Q38. What does `NEXT_PUBLIC_` indicate?**  
It identifies variables intended for exposure to browser-side code through
Next.js's environment-variable handling. Never put secrets in these values.

**Q39. Why must `.env` files be handled carefully?**  
They can contain credentials. Keep secrets out of Git and logs, use separate
values per environment and rotate exposed credentials.

## Intermediate

### 14. Server vs Client Components

**Q40. What is a Server Component?**  
It renders in the server environment and can use server-only resources. Its
output is combined with client boundaries to build the user interface.

**Q41. When should you use a Client Component?**  
Use one for browser interactivity requiring React state, effects, event handlers
or browser APIs. Mark the relevant boundary with `'use client'`.

**Q42. Does a Client Component never render on the server?**  
No. Client Components can be prerendered on the server and then hydrated in the
browser. `'use client'` establishes a module boundary, not a promise of
browser-only initial rendering.

### 15. Server Actions

**Q43. What is a Server Action?**  
It is an asynchronous server function used through React and Next.js's
supported server-function mechanisms, often for form submissions and mutations.

**Q44. How should a Server Action process a form?**  
Authenticate the caller, validate the submitted values, authorize the requested
operation, perform the mutation and return a safe result. Refresh relevant cached
data when necessary.

**Q45. Are Server Actions automatically authorized?**  
No. Treat them as externally reachable server entry points. Never trust a
client-supplied user ID or role without verifying the session and permissions.

### 16. Data fetching and caching

**Q46. Where can an App Router application fetch data?**  
Server Components can call APIs or server-side data access directly. Client
Components can use client-side fetching when interactive updates require it.

**Q47. What changes when Cache Components are enabled?**  
The application can explicitly cache supported functions or components using
`'use cache'`, and use `cacheLife` to describe a cache lifetime. Request-time
work can be isolated behind Suspense boundaries.

**Q48. Why must a cache key account for user or tenant context?**  
An incomplete key can return one user's data to another. Authenticate and
authorize first, use appropriate cache scope and avoid placing request APIs
inside unsupported shared-cache scopes.

### 17. Route Handlers

**Q49. What is a Route Handler?**  
A handler defined in `route.ts` or `route.js` that responds to supported HTTP
methods using Web Request and Response APIs.

**Q50. When would you use a Route Handler instead of a Server Action?**  
Use a Route Handler when you need an HTTP API for external clients, webhooks or
custom response handling. Server Actions are often convenient for application
mutations initiated through React.

**Q51. How should a work-order API handler be secured?**  
Authenticate the request, authorize access to the tenant and resource,
validate inputs, use safe database operations and return only permitted fields.

### 18. Dynamic routes

**Q52. What is a dynamic route segment?**  
A folder such as `[id]` represents a value supplied in the URL. For example,
`app/work-orders/[id]/page.tsx` can handle different work-order IDs.

**Q53. How are dynamic route parameters accessed in current App Router APIs?**  
In current Next.js versions, page `params` is asynchronous; await it before
reading the segment. Confirm the type and behavior for your installed version.

**Q54. Does knowing a resource ID grant access to that resource?**  
No. Validate the ID and authorize the signed-in user against the resource and
tenant before returning data.

### 19. Route groups

**Q55. What is a route group?**  
A parenthesized folder, such as `(auth)` or `(dashboard)`, organizes route files
without adding the group name to the URL.

**Q56. Why use route groups?**  
They can organize related pages and support different layout structures without
changing public URL paths.

**Q57. Can two route groups produce the same URL?**  
They must not define conflicting routes that resolve to the same URL. Plan the
directory structure so each public path is unambiguous.

### 20. Parallel routes

**Q58. What are parallel routes?**  
They let a layout render multiple named slots at the same time. Slot folders
use the `@slot` naming convention.

**Q59. Give an example of a parallel route.**  
A dashboard can render an analytics panel and a notifications panel as separate
slots within the same layout, each with its own route content.

**Q60. Why is `default.tsx` useful for a slot?**  
It provides fallback content for a slot when Next.js cannot recover its active
state during a hard navigation or reload.

### 21. Intercepting routes

**Q61. What are intercepting routes?**  
They let an application show a route's content within the current layout
context during certain client-side navigations.

**Q62. What is a common use case?**  
Opening a photo or work-order detail in a modal while retaining the list behind
it, but showing a full page when the URL is loaded directly.

**Q63. Why must both navigation modes be tested?**  
A soft client navigation and a direct page load can render different UI.
Both must provide correct content, access control and usable navigation.

### 22. Middleware and Proxy

**Q64. What is Next.js Proxy?**  
Proxy runs before a request completes and can redirect, rewrite, modify
headers or return a response. In Next.js 16, the file convention is `proxy.ts`.

**Q65. What happened to `middleware.ts`?**  
In Next.js 16 the middleware file convention is deprecated and renamed to
Proxy. Older projects and interview questions may still use the old name.

**Q66. Is a Proxy redirect enough to protect sensitive data?**  
No. It can provide an early navigation check, but server-side data access,
Route Handlers and Server Actions must also enforce authorization.

### 23. Authentication patterns

**Q67. What are authentication, session management and authorization?**  
Authentication verifies identity; session management maintains identity across
requests; authorization decides which operations and data are allowed.

**Q68. Where should a session be verified?**  
Verify it in trusted server-side code before protected operations. A reusable
server-side data-access layer can centralize checks.

**Q69. What exists in this repository's auth package?**  
It includes reusable provider factories, callbacks, session services,
authorization policies and persistence interfaces. Dashboard wiring and
concrete persistence integration are not established by those interfaces alone.

### 24. Cookies and headers

**Q70. How do current Next.js APIs read cookies and headers?**  
Use the supported asynchronous `cookies()` and `headers()` APIs from
`next/headers` in appropriate server contexts.

**Q71. Why are `HttpOnly`, `Secure` and `SameSite` important for session cookies?**  
They help reduce exposure to client-side scripts, insecure transport and
certain cross-site request scenarios. Correct settings depend on deployment.

**Q72. Can cookies be modified during any server render?**  
No. Cookie modification must occur where Next.js can set response headers, such
as supported Server Functions or Route Handlers, before the response is sent.

### 25. Metadata API

**Q73. What is the Metadata API?**  
It provides a structured way to define page metadata such as titles,
descriptions and social-sharing information.

**Q74. What is the difference between static metadata and `generateMetadata`?**  
Static metadata is exported as a fixed object; `generateMetadata` computes
metadata when it depends on route parameters or data.

**Q75. Should metadata include private customer information?**  
Only if it is intentionally safe to expose. Metadata can appear in HTML, browser
history, search results and social previews.

## Advanced

### 26. ISR and revalidation

**Q76. What is Incremental Static Regeneration?**  
ISR allows prerendered content to be refreshed without rebuilding the entire
site. A cache lifetime or invalidation policy determines when content is
regenerated.

**Q77. What is the difference between time-based and on-demand revalidation?**  
Time-based revalidation refreshes according to a configured lifetime;
on-demand revalidation is triggered after a relevant event or mutation.

**Q78. Does the same ISR configuration apply to every Next.js app?**  
No. Cache Components and the previous caching model have different APIs and
rules. The project's `cacheComponents: true` makes the Cache Components guide
the relevant starting point.

### 27. Streaming with Suspense

**Q79. What is streaming?**  
Streaming sends parts of a response as they become ready instead of waiting for
all data before returning the complete page.

**Q80. How does Suspense help with streaming?**  
A Suspense boundary can send a fallback first, then replace it with the resolved
content. Separate boundaries allow independent sections to load separately.

**Q81. How could a dashboard use streaming?**  
Show the page shell immediately, then stream a slower reports panel behind its
own fallback. Protect each data source and handle failures appropriately.

### 28. React `cache()` utility

**Q82. What does React's `cache()` utility do in server rendering?**  
It memoizes a function for React Server Component rendering so repeated calls
with matching arguments can reuse work within the applicable server request.

**Q83. Is `cache()` the same as a persistent Next.js data cache?**  
No. React request memoization and Next.js persistent caching have different
lifetimes and purposes. Do not rely on `cache()` alone for cross-request caching.

**Q84. Give an authentication-related use case for `cache()`.**  
Server components in the same render can share a verified session lookup,
provided the function and its inputs are used correctly and authorization is
still applied to each protected operation.

### 29. `unstable_cache`

**Q85. What does `unstable_cache` do?**  
It caches the result of an asynchronous operation, such as a database query,
for reuse across requests according to its keys and options.

**Q86. What is the recommended Next.js 16 alternative for most use cases?**  
The current documentation recommends Cache Components and `'use cache'` for
most cases. `unstable_cache` remains relevant for some cross-deployment
persistence needs, including cases involving Webpack builds.

**Q87. Can a cached function directly read request cookies?**  
Not inside an `unstable_cache` scope. Read request data outside the cached
function and pass appropriate values as arguments; still prevent unsafe
cross-user sharing.

### 30. `generateStaticParams`

**Q88. What does `generateStaticParams` do?**  
It supplies parameter combinations that Next.js can prerender for a dynamic
route, such as selected product or article IDs.

**Q89. Does it replace authorization for a dynamic route?**  
No. Prerendering parameters and authorizing a request are separate concerns.
Avoid generating private tenant-specific pages as publicly shared content.

**Q90. Does it run again automatically during every ISR refresh?**  
No. Do not assume revalidation reruns `generateStaticParams`; check the
installed version's documentation for handling paths not generated at build.

### 31. Advanced authentication patterns

**Q91. How would you implement role-based authorization?**  
Authenticate the user, load or verify current roles and permissions, then check
the requested action and resource on the server.

**Q92. What is the risk of long-lived permissions embedded in a token?**  
Permissions can change while the token remains valid. Use an appropriate
session lifetime, revocation or server-side freshness strategy.

**Q93. How should multi-tenant access be enforced?**  
Derive tenant identity from a trusted session and verify access in every
relevant data query and mutation. Do not trust a tenant ID submitted by itself.

### 32. Prisma and Drizzle patterns

**Q94. What are Prisma and Drizzle?**  
They are TypeScript-oriented database tools with different APIs and approaches.
Both can support typed database access; choose based on project requirements.

**Q95. Where should database calls live in a Next.js application?**  
Keep them in server-only data-access code called by Server Components, Server
Actions or Route Handlers. Do not expose credentials or database clients to
browser bundles.

**Q96. Does this project's Prisma dependency mean the database is integrated?**  
No. Its manifest declares Prisma and a PostgreSQL adapter, but a working schema,
configured database and dashboard integration must be verified separately.

### 33. Edge Runtime

**Q97. What is the Edge Runtime?**  
It is a runtime environment with a more limited API surface than a full Node.js
runtime, designed for supported deployments and request-processing use cases.

**Q98. Why might a package fail in an Edge Runtime?**  
It may depend on Node.js APIs, native modules or other capabilities unavailable
in that runtime. Verify the library and deployment platform's compatibility.

**Q99. Should every route use the Edge Runtime?**  
No. Choose a runtime based on latency, library support, data locality and
operational requirements. A database-heavy route may need Node.js.

### 34. Internationalisation (i18n)

**Q100. What is internationalisation?**  
It is designing an application so it can support different languages,
regional formats and cultural conventions.

**Q101. How can an App Router application represent a locale in the URL?**  
It can use a locale segment such as `/en/...` or `/fr/...`, with appropriate
routing and translation handling.

**Q102. Is translation the only part of i18n?**  
No. Date, number, currency and time-zone formatting, text direction and
accessible translated content also matter.

### 35. Testing with Vitest and Playwright

**Q103. What is Vitest commonly used for?**  
It runs unit and integration tests for supported JavaScript and TypeScript
code, including React components with suitable testing utilities.

**Q104. What is Playwright commonly used for?**  
It automates browsers for end-to-end testing of real user flows across a
running application.

**Q105. What should a work-order flow test cover?**  
Test authentication, authorization, form validation, successful creation,
failure handling and visibility of the resulting record. Use isolated test data.

### 36. `useOptimistic`

**Q106. What does React's `useOptimistic` hook do?**  
It helps show temporary optimistic state while an action is pending, before
the authoritative result is available.

**Q107. How could it improve work-order updates?**  
The interface can immediately show an intended status change while the server
processes it, making the interaction feel faster.

**Q108. What must happen if the server rejects an optimistic change?**  
The UI must return to or reconcile with authoritative state and show an error.
Authorization and validation remain server responsibilities.

### 37. Custom hook patterns

**Q109. What is a custom hook?**  
A function beginning with `use` that composes React hooks to share stateful
logic between components.

**Q110. Can a custom hook replace server-side authorization?**  
No. Client hooks can improve presentation and user experience, but protected
data and operations must be authorized on the server.

**Q111. What should a reusable data hook expose?**  
A clear contract for data, loading, error and relevant actions. It should also
handle stale requests and cleanup where applicable.

## Production

### 38. Vercel deployment

**Q112. How is a Next.js application commonly deployed to Vercel?**  
Connect a repository or use the Vercel CLI, select the application root, set
build settings and environment variables, then deploy and verify the result.

**Q113. What matters for this monorepo's deployment?**  
The dashboard lives under `packages/` and depends on workspace packages.
Configure the project root and install/build behavior so the workspace and
lockfile are available to the build.

**Q114. Does a successful deployment prove every feature works?**  
No. Run smoke tests for routes, authentication, environment configuration and
external integrations after deployment.

### 39. Environment management

**Q115. Why separate development, preview and production variables?**  
The environments may use different databases, credentials and service
endpoints. Separation reduces accidental access to production resources.

**Q116. How should secrets be managed?**  
Use an appropriate secret-management mechanism, restrict access, avoid
committing values and rotate credentials when exposed or no longer needed.

**Q117. What happens when a public variable is embedded in a client build?**  
It becomes available to browser users and can be fixed at build time. Never
use public variables for secrets; rebuild when required by the deployment model.

### 40. Output tracing

**Q118. What is output file tracing?**  
Next.js traces files needed by a production server so deployment tooling can
package the application with its required runtime dependencies.

**Q119. What is standalone output?**  
A Next.js build option that creates a smaller deployable server output with
traced dependencies, useful for some self-hosted deployments.

**Q120. Why can tracing require extra care in a monorepo?**  
Dependencies or runtime files may live outside the application directory.
Configure the tracing root and any includes according to the installed version.

### 41. Bundle analysis

**Q121. What is a client bundle?**  
It is the JavaScript and other assets delivered to the browser for client-side
execution and interactivity.

**Q122. How can bundle analysis help?**  
It shows which modules contribute to bundle size, helping identify heavy
dependencies, duplicated packages or unnecessary client-side imports.

**Q123. How can you reduce client-side JavaScript?**  
Keep suitable work in Server Components, limit client boundaries, split code
and avoid importing large libraries where they are not needed. Measure results.

### 42. Core Web Vitals

**Q124. What are Core Web Vitals?**  
They are user-experience metrics focused on loading, responsiveness and visual
stability, commonly measured as LCP, INP and CLS.

**Q125. What do LCP, INP and CLS measure?**  
Largest Contentful Paint measures major content loading; Interaction to Next
Paint measures responsiveness; Cumulative Layout Shift measures unexpected
visual movement.

**Q126. How might you improve these metrics?**  
Optimize critical images and server response, reduce expensive client work and
reserve space for dynamic content. Use real measurements to identify causes.

### 43. Content Security Policy

**Q127. What is a Content Security Policy?**  
CSP is a browser-enforced policy controlling which resources and scripts a page
may load or execute, helping reduce the impact of certain injection attacks.

**Q128. Is CSP a replacement for input validation and output encoding?**  
No. It is defense in depth; continue to validate input, encode output and avoid
unsafe HTML handling.

**Q129. What should be considered when deploying a nonce-based CSP?**  
Generate and propagate the nonce securely per response, configure allowed
sources carefully and understand the rendering and caching implications.
Test the policy before enforcing it broadly.

### 44. Rate limiting

**Q130. What is rate limiting?**  
It restricts how frequently a client or identity can perform an operation over
a defined period.

**Q131. Which endpoints may need stricter limits?**  
Login, password reset, expensive searches and write operations are common
examples. Limits should reflect risk and legitimate usage.

**Q132. Why is an in-memory counter often insufficient in production?**  
Multiple instances do not automatically share memory and instances can
restart. Distributed deployments generally need a coordinated store or service.

### 45. Monitoring with Sentry

**Q133. What does an error-monitoring tool such as Sentry provide?**  
It can collect and group exceptions and provide diagnostic context for
investigating failures, subject to configuration and privacy controls.

**Q134. What context is useful in an error report?**  
An operation name, release version and non-sensitive correlation information
can help reproduce and trace the issue.

**Q135. What should not be sent to monitoring by default?**  
Passwords, access tokens and unnecessary personal data. Apply filtering,
redaction, retention and access controls appropriate to the organization.

### 46. Multi-zone architecture

**Q136. What is a Next.js multi-zone architecture?**  
It composes multiple independently deployed Next.js applications under
different URL paths behind routing infrastructure.

**Q137. Why might an organization choose multiple zones?**  
Teams can deploy separate parts of a larger application independently or
gradually migrate an existing site.

**Q138. What tradeoffs do multi-zone deployments introduce?**  
They add routing, shared authentication, asset and operational complexity.
Navigation between zones may require a full page load.

### 47. OpenTelemetry

**Q139. What is OpenTelemetry?**  
It is a set of APIs, SDKs and conventions for collecting observability data,
including traces and metrics, with logs supported through its ecosystem.

**Q140. What is a distributed trace?**  
It connects spans representing work across services, helping explain the path
and latency of a request.

**Q141. What does this project declare for observability?**  
It declares OpenTelemetry and Lumigo dependencies and has shared tracing and
logging helpers. Those declarations do not prove telemetry is configured or
exporting in a deployed dashboard.

### 48. Connection pooling

**Q142. What is database connection pooling?**  
It reuses a managed set of database connections rather than creating a new
connection for every operation.

**Q143. Why is connection management important in serverless deployments?**  
Many concurrent instances can each open connections, exhausting database
limits. Pooling, concurrency limits and platform-specific configuration matter.

**Q144. How should a Next.js application configure pooling?**  
Follow the database driver's and hosting platform's guidance, size limits for
expected concurrency, monitor connection usage and test with realistic load.

## Further reading

- [Next.js documentation](https://nextjs.org/docs)
- [Caching with Cache Components](https://nextjs.org/docs/app/getting-started/caching)
- [ISR without Cache Components](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- [ISR with Cache Components](https://nextjs.org/docs/app/guides/incremental-static-regeneration-cache-components)
- [`unstable_cache` reference](https://nextjs.org/docs/app/api-reference/functions/unstable_cache)
- [Proxy file convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
- [Authentication guide](https://nextjs.org/docs/app/guides/authentication)
