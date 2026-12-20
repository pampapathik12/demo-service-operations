# Service Operations Interview Questions and Answers

Questions 1–400 of a proposed 2,000-question bank. Answers are concise.
General theory is distinguished from repository-specific facts; declared
dependencies are not necessarily integrated or running.

## Architecture and monorepo

1. **What is a monorepo?** A repository containing multiple related packages managed together.
2. **How many workspace packages are in this repository?** Five: dashboard, auth core, common utilities, UI components, and JSON Schema forms.
3. **Which package is the application?** `demo-nextgen-service-dashboard`.
4. **Which packages does the dashboard declare as workspace dependencies?** All four other workspace packages.
5. **What does `workspace:*` mean in pnpm?** Resolve the dependency from the local workspace, requiring a matching workspace package.
6. **What does `pnpm-workspace.yaml` do here?** Includes packages matching `packages/*` in the workspace.
7. **What is the role of the lockfile?** It records resolved dependency versions and resolution information for reproducible installs.
8. **Does a declared package dependency prove runtime integration?** No; code must actually import and use it.
9. **Why separate common utilities from domain features?** Shared, domain-independent behavior can be reused without duplicating implementation.
10. **Why separate UI components from application pages?** Reusable presentation components can be developed independently of routing and business workflows.
11. **What is a package public API?** The supported set of exports that consumers should import.
12. **What is a barrel file?** An `index.ts` that re-exports selected modules from a directory.
13. **What is the benefit of package export maps?** They define supported import paths and hide undeclared internal paths from package consumers.
14. **What is the difference between a dependency and peer dependency?** A dependency is installed for the package; a peer expresses compatibility with a dependency supplied by the consumer.
15. **Why declare React as a UI library peer dependency?** It helps the app and library use a compatible shared React installation.
16. **What is the current dashboard implementation status?** It has a Next.js starter page, layout and stylesheet; inspected feature folders are empty.
17. **Do empty route directories implement application endpoints?** No; Next.js needs appropriate route files such as `page.tsx` or `route.ts`.
18. **Does this repository's root `build` script build every package independently?** No; it targets the dashboard.
19. **What is a cross-cutting concern?** Functionality such as logging, tracing or authentication used across multiple features.
20. **How would you reduce coupling between authentication and a database?** Depend on repository interfaces and supply database-specific adapters externally.

## TypeScript and JavaScript

21. **What does TypeScript add to JavaScript?** Static types and tooling that are checked before runtime.
22. **Are TypeScript types runtime validators?** No; types are generally erased during compilation.
23. **Why validate external input with Zod or AJV?** External values can violate compile-time assumptions at runtime.
24. **What is an interface?** A TypeScript description of an object's expected structure.
25. **What is a type alias?** A name for a type expression, including unions, primitives and object types.
26. **What is a generic?** A type parameter that allows reusable code to retain information about its input and output types.
27. **What is a union type?** A type allowing a value to be one of several alternatives.
28. **What is a discriminated union?** A union whose members have a common literal property used for narrowing.
29. **How does `ApiResponse<T>` use a discriminant?** Its `success` boolean distinguishes success from error responses.
30. **What is type narrowing?** Refining a union to a more specific type using checks.
31. **Why prefer `unknown` to `any` for untrusted data?** `unknown` requires validation or narrowing before use.
32. **What does `readonly` express?** A compile-time restriction against mutation through that typed reference.
33. **What does `import type` do?** Imports a type without creating a runtime value import.
34. **What does `strict` TypeScript mode provide?** A group of stricter checks that catch more potential type errors.
35. **What does `noEmit` mean?** TypeScript checks the project without producing compiled JavaScript files.
36. **What does `async` return?** A promise, even when the function returns a plain value.
37. **What does `await` do?** Waits for a promise to settle and yields its result or throws its rejection.
38. **What is the difference between `null` and `undefined`?** Both represent absence, but they are distinct JavaScript values.
39. **Why avoid unsafe type assertions?** Assertions do not validate runtime values and can hide incorrect assumptions.
40. **What is immutability in UI state?** Updating data by creating new values rather than mutating existing state directly.

## React fundamentals

41. **What is a React component?** A function or class that describes UI from inputs and state.
42. **What are props?** Inputs passed from a parent component to a child.
43. **What is state?** Data managed by a component or state system that can cause UI updates.
44. **How do props differ from state?** Props are supplied to a component; state is managed by it or a state owner.
45. **What is JSX?** Syntax that expresses React elements using HTML-like markup in JavaScript or TypeScript.
46. **What triggers a React render?** Changes such as updated state, new parent props or subscribed context updates.
47. **What is reconciliation?** React's process for determining how a new element tree updates the existing UI.
48. **Why are stable list keys important?** They help React match items across renders and preserve the correct component state.
49. **When is an array index a poor key?** When items can be reordered, inserted or removed.
50. **What is a controlled input?** An input whose value is driven by React state or a form controller.
51. **What is an uncontrolled input?** An input whose current value is primarily managed by the DOM.
52. **What is a React hook?** A function that uses React features such as state, effects or context in a component or custom hook.
53. **What are the rules of hooks?** Call hooks at the top level of React components or custom hooks, consistently across renders.
54. **What does `useState` return?** The current state and a function for scheduling updates.
55. **When should the functional state updater be used?** When the next state depends on the previous state.
56. **What is `useEffect` for?** Synchronizing a component with an external system after rendering.
57. **What is an effect cleanup?** A function that reverses or disposes of a previous effect, such as clearing a timer.
58. **What does this project's `useDebounce` hook do?** It updates the returned value after a delay and clears the previous timer on change.
59. **Why should effect dependencies be accurate?** Missing or unstable dependencies can cause stale values or unnecessary reruns.
60. **What is `useRef` useful for?** Holding a mutable value or DOM reference without triggering renders on change.
61. **What is React context?** A mechanism to provide values to descendants without passing them through every intermediate component.
62. **When might context cause unnecessary renders?** When a provider value changes frequently and many consumers subscribe.
63. **What is `useMemo` for?** Caching a calculation between renders when its dependencies have not changed.
64. **What is `useCallback` for?** Caching a function reference between renders based on dependencies.
65. **Should every function be wrapped in `useCallback`?** No; use it when there is a measured or clear reference-stability benefit.
66. **What is lifting state up?** Moving shared state to a common ancestor of components that need it.
67. **What is component composition?** Building complex UI from smaller components, often using `children`.
68. **Why use a custom hook?** To reuse stateful logic without duplicating it across components.
69. **What is an error boundary?** A React component mechanism for handling errors in a descendant render tree.
70. **What is React Strict Mode useful for?** Development checks that help expose unsafe or impure behavior.

## Next.js

71. **What is Next.js?** A React framework providing routing, rendering and server features.
72. **Which router does this dashboard use?** The App Router, under `src/app`.
73. **What does `app/page.tsx` represent?** The UI for a route; at the root it represents `/`.
74. **What does `app/layout.tsx` provide?** Shared layout around a route segment and its descendants.
75. **What does the dashboard root layout currently include?** HTML/body structure, Geist fonts, global CSS and starter metadata.
76. **What is a route group?** A parenthesized folder used to organize routes without adding its name to the URL.
77. **Does a route group create a page by itself?** No; a page or other route file must still exist.
78. **What is a route handler?** Server-side HTTP handling defined in an App Router `route.ts` or `route.js` file.
79. **What is a Server Component?** A React component rendered in the server environment that can access server-only resources.
80. **What is a Client Component?** A component marked with `use client` that can use client-side interactivity and hooks.
81. **Does a Client Component mean it is never rendered on a server?** No; it can participate in server prerendering before client hydration.
82. **What is hydration?** React attaching client behavior to server-rendered HTML.
83. **What can cause hydration mismatches?** Different server and initial client output, such as time-dependent or browser-only values.
84. **Why keep secrets in server-only code?** Browser-delivered code and data can be inspected by users.
85. **What is a dynamic route segment?** A route folder such as `[id]` whose value is provided as a route parameter.
86. **What does `next/image` provide?** Image rendering features such as optimization and layout-aware sizing.
87. **Where are public static files stored?** In the application's `public` directory.
88. **What is the purpose of `next.config.ts`?** It configures Next.js behavior for the application.
89. **What does this dashboard's build command use?** `next build --webpack`, according to its manifest.
90. **Does the presence of Turbopack options prove the production build uses Turbopack?** No; the build script explicitly selects Webpack.
91. **What is server-side rendering?** Generating HTML on the server for a request or rendering operation.
92. **What is static rendering?** Generating reusable output ahead of requests when appropriate.
93. **What is streaming?** Sending parts of a response as they become available rather than waiting for the entire result.
94. **What is a loading UI in the App Router?** A route-segment fallback commonly defined with `loading.tsx`.
95. **Why must server routes still authorize requests?** Client-side visibility does not prevent direct HTTP requests.
96. **What is the role of environment variables?** They configure runtime or build behavior without hardcoding deployment-specific values.
97. **Why should public environment variables not contain secrets?** Values exposed to client bundles can be read by users.
98. **What is the current dashboard home page?** The generated Next.js starter page, not an operational service dashboard.
99. **Does installing Prisma automatically create dashboard API routes?** No; routes, schema and integration must be implemented.
100. **How should you check version-specific Next.js behavior?** Consult the documentation for the installed version and verify with tests.

## UI libraries and styling

101. **What is a component library?** A collection of reusable UI components and related utilities.
102. **What is the role of `demo-ui-components`?** It supplies shared primitives, domain UI, hooks, providers and styles.
103. **What is Radix UI?** A set of accessible, composable UI primitives.
104. **Does using Radix guarantee complete accessibility?** No; application markup, labels, focus handling and testing still matter.
105. **What is Tailwind CSS?** A utility-first CSS framework for composing styles with classes.
106. **What does `tailwind-merge` help with?** Resolving conflicting Tailwind utility classes.
107. **What is `clsx` used for?** Conditionally composing class names.
108. **What is class-variance-authority useful for?** Defining component style variants using structured class combinations.
109. **What is a design token?** A reusable design value such as a color, spacing value or radius.
110. **What is a theme provider?** A component that exposes theme state or configuration to descendants.
111. **What should a button used only as an icon have?** An accessible name, such as an appropriate `aria-label`.
112. **Why associate labels with form controls?** To make the control's purpose available to users and assistive technologies.
113. **What is keyboard accessibility?** Ability to operate a UI without requiring a mouse.
114. **What is focus management in a dialog?** Moving and containing focus appropriately, then restoring it when the dialog closes.
115. **What does TanStack Table provide?** Headless table state and logic, leaving rendering and styling to the application.
116. **Why display loading and empty states separately?** No data yet and a completed request with no results are different situations.
117. **What is responsive design?** Adapting layout and presentation to different viewport sizes and input contexts.
118. **How does `DashboardGrid` choose its layout?** It maps a `columns` prop to responsive grid class names.
119. **What is the benefit of shared status components?** Consistent visual representation of status across features.
120. **Why should color not be the only status indicator?** Users may not perceive color differences; text or icons provide additional meaning.

## Authentication and authorization

121. **What is authentication?** Establishing who a user is.
122. **What is authorization?** Deciding whether an identified user may perform an action.
123. **What is the difference between a role and a permission?** A role groups responsibilities; a permission represents an allowed action or capability.
124. **What authentication providers exist in this auth package?** Credentials, GitHub and Google provider factories.
125. **Who supplies the credentials authentication function?** The application consuming `createCredentialsProvider`.
126. **What validates credentials before the injected authenticator runs?** The package's login schema.
127. **What happens when an authenticated identity is inactive?** The credentials provider rejects the login result.
128. **What is OAuth?** An authorization framework commonly used to delegate access through an identity provider.
129. **What is a JWT?** A compact token format containing claims, typically signed and sometimes encrypted.
130. **Does a signed JWT automatically hide its contents?** No; signing protects integrity, not confidentiality.
131. **What does this package's JWT callback copy from a user?** Identity, roles, permissions and active status into token fields.
132. **What does the JWT callback do when no user is supplied?** Returns the existing token unchanged.
133. **What is a session?** A representation of an authenticated user's ongoing interaction with an application.
134. **Why store a hash of a session token instead of the raw token?** It reduces exposure of usable session tokens if the session store leaks.
135. **What does `DefaultSessionService` need to access session data?** Implementations of the session and identity repository interfaces.
136. **What happens when a stored session is expired?** The service revokes it and returns no active session.
137. **What happens when the user for a session is inactive?** The service revokes the session and returns no active session.
138. **What is session revocation?** Invalidating a session before or at the end of its normal lifetime.
139. **What is least privilege?** Giving an identity only the access required for its tasks.
140. **Why must authorization be enforced on the server?** A caller can bypass client UI and invoke endpoints directly.

## JSON Schema and forms

141. **What is JSON Schema?** A vocabulary for describing and validating JSON data structure and constraints.
142. **What is AJV?** A JavaScript JSON Schema validator.
143. **What is the purpose of `ajv-formats`?** It adds support for common format validators to AJV.
144. **What does `JSONSchemaForm` render?** Schema properties via the field renderer within a React Hook Form provider.
145. **What does `useJSONSchemaForm` connect?** React Hook Form state and submission with schema validation.
146. **What is a form resolver?** An adapter that translates validation results into the form library's expected shape.
147. **What does the field registry do?** Maps supported field types to their React components.
148. **What is a custom widget?** A registered component used to render a field in a specialized way.
149. **What happens when a requested custom widget is missing?** The renderer displays an alert indicating it is not registered.
150. **What does `x-visibleWhen` control?** Conditional display of a field based on form values.
151. **Does hiding a form field automatically enforce authorization?** No; the server must independently validate and authorize submitted data.
152. **How does visibility behave when the condition is invalid?** The implementation leaves the field visible.
153. **What is a required field in JSON Schema?** A property named in an object's `required` array.
154. **Why validate submitted data on the server too?** Clients can be bypassed or modified.
155. **What are object fields?** Fields representing nested objects with their own properties.
156. **Does the renderer support arrays?** It supports object arrays and certain primitive arrays with a single item schema.
157. **Are tuple arrays supported by the renderer?** No; it explicitly reports them as unsupported.
158. **What is a validation error path?** A location identifying the field or nested value that failed validation.
159. **What is the purpose of `Controller` from React Hook Form?** It connects controlled components to form state.
160. **Why map AJV errors to form errors?** To display meaningful field-level feedback through the form library.

## Prisma and database theory

161. **What is Prisma?** A database toolkit that includes a schema, generated client and migration tooling.
162. **Does this repository's manifest prove a working database exists?** No; a dependency and scripts alone do not prove configuration or integration.
163. **What is a Prisma schema?** A file describing data models, data source and client generator configuration.
164. **What does `prisma generate` generally do?** Generates artifacts such as a Prisma Client from the configured schema.
165. **What is a database migration?** A versioned change to database structure or related data.
166. **How does a migration differ from a query?** A migration changes database structure or managed data; a query reads or modifies records.
167. **What is a primary key?** A column or set of columns that uniquely identifies a row.
168. **What is a foreign key?** A constraint connecting a row to a referenced key in another table.
169. **What is a one-to-many relationship?** One record can be associated with multiple records on the other side.
170. **What is a many-to-many relationship?** Multiple records on each side can be associated, typically through a join table.
171. **What is a transaction?** A group of database operations treated as one atomic unit.
172. **What does atomicity mean?** The transaction's changes either all succeed or are rolled back.
173. **What is an index?** A database structure that can speed up lookups at the cost of storage and write overhead.
174. **What is the N+1 query problem?** Fetching a list and then issuing an additional query for each item.
175. **How can N+1 queries be reduced?** Fetch related data in batches or with an appropriate join/include strategy.
176. **What is pagination?** Retrieving a subset of a larger result set.
177. **What is offset pagination?** Selecting results after skipping a specified number of rows.
178. **What is cursor pagination?** Retrieving results relative to a stable position or key.
179. **Why validate and bound page size?** To prevent invalid requests and excessive database or application load.
180. **What is a repository interface?** An abstraction defining persistence operations without binding callers to a database implementation.

## Shared utilities, HTTP and observability

181. **What is a standard API response envelope?** A consistent response structure used across endpoints.
182. **How are success and error responses distinguished in common utilities?** By the `success` boolean discriminant.
183. **What does `createPaginationMeta` calculate?** Page, limit, total, total pages and next/previous-page indicators.
184. **What is HTTP status 400 generally used for?** A request the server considers invalid.
185. **What is HTTP status 401 generally used for?** A request lacking valid authentication credentials.
186. **What is HTTP status 403 generally used for?** A request understood by the server but refused due to insufficient access.
187. **What is HTTP status 404 generally used for?** A requested resource that is not found or is not disclosed.
188. **What does `safeFetch` provide?** URL checks, optional allowed hosts, timeout handling and explicit errors for failed responses.
189. **Does hostname validation alone prevent all SSRF?** No; DNS, redirects and network boundaries must also be considered.
190. **What is structured logging?** Recording log events as structured fields rather than only unstructured text.
191. **Why add a request or trace ID to logs?** It helps correlate events belonging to the same operation.
192. **What is a distributed trace?** A set of related spans describing work across components or services.
193. **What is an OpenTelemetry span?** A timed operation within a trace, with attributes and optional events.
194. **Why avoid logging passwords and tokens?** Logs can be widely accessible and retained for long periods.
195. **What is a timeout?** A limit on how long an operation may take before it is cancelled or treated as failed.
196. **What is an idempotent operation?** Repeating it has the same intended effect as performing it once.
197. **Why should errors exposed to clients be sanitized?** Internal details can disclose sensitive information or implementation details.
198. **What is the difference between a unit and an integration test?** A unit test isolates behavior; an integration test exercises interactions between components.
199. **What is a type-check?** Static verification of TypeScript types; it does not prove runtime correctness.
200. **How should project completion be verified?** Compare behavior with requirements and run relevant type-checks, tests and integration checks.

## React state, effects and rendering

201. **What is derived state?** A value calculated from existing props or state rather than stored separately.
202. **Why avoid storing a value that can be derived?** Duplicate state can become inconsistent with its source.
203. **How do you update an object in React state?** Create a new object containing the changes and pass it to the setter.
204. **How do you update one item in an array state?** Map over the array and replace the matching item with a new object.
205. **Why can mutation make React updates unreliable?** React may see the same object reference and skip an expected update.
206. **What is a stale closure?** A function that continues to use values captured by an earlier render.
207. **How can an interval callback use the latest state?** Use a functional state updater or another carefully managed latest-value strategy.
208. **When does an effect cleanup run?** Before the effect reruns with changed dependencies and when the component unmounts.
209. **Should a network request be made during rendering?** Rendering should remain pure; use an appropriate framework data mechanism or effect.
210. **How can an effect avoid applying a stale request result?** Cancel the request or ignore the result after cleanup.
211. **What is a memory leak in React?** An external resource or subscription persists after it is no longer needed.
212. **How would you test debounce behavior?** Use controlled timers and verify updates occur only after the configured delay.
213. **What happens when the debounce input changes before the timer expires?** The previous timer is cleared and a new one is scheduled.
214. **Can a custom hook render UI by itself?** It provides reusable logic; the consuming component renders the UI.
215. **What is the difference between state and a ref?** State updates can trigger renders; changing a ref does not.
216. **What is prop drilling?** Passing data through intermediate components that do not directly need it.
217. **When is composition preferable to context?** When passing elements or children clearly solves the sharing need without global context.
218. **What is the purpose of `React.memo`?** It may skip rerendering a component when its props are unchanged.
219. **Why can a new object prop defeat memoization?** Its reference changes even if its contents are equivalent.
220. **Why should performance changes be measured?** Memoization adds complexity and may not improve the actual bottleneck.

## React application scenarios

221. **How would you model request loading?** Track loading, successful data and error states explicitly.
222. **Why should error and empty states differ?** A failed request and a successful response with no records require different user actions.
223. **How can a search input avoid a request per keystroke?** Debounce the query before triggering the request.
224. **How would you prevent an old search response overwriting a new one?** Abort the old request or compare request identity before updating state.
225. **Where should selected table filters live?** In the closest shared owner that needs them, or in the URL when shareable navigation is required.
226. **Why use a stable database ID as a list key?** It preserves the identity of a record when the list changes order.
227. **What is optimistic UI?** Updating the interface before a server operation completes, with rollback or reconciliation on failure.
228. **What must an optimistic update handle?** Server rejection, conflicts, retries and restoration or reconciliation of state.
229. **How would you handle an action that can be submitted twice?** Disable or guard the pending action and enforce appropriate server-side idempotency.
230. **What is a skeleton screen?** A placeholder suggesting the layout of content while data loads.
231. **Should a loading spinner have accessible text?** Yes; convey progress or loading status to assistive technology.
232. **Why should a form show validation near the field?** It helps users identify and correct the specific issue.
233. **How should a page handle a failed save?** Keep the user's input and show an actionable error.
234. **What should a confirmation dialog do after closing?** Restore focus to a sensible triggering element when appropriate.
235. **Why is direct DOM manipulation risky in React?** It can conflict with React's ownership of the rendered DOM.
236. **How should a component subscribe to browser events?** Register the listener in an effect and remove it in cleanup.
237. **When is state local rather than global?** When it is needed only within one component or a small subtree.
238. **When could Zustand be useful?** For client state shared across otherwise distant components, if the application requires it.
239. **Does this repository's Zustand dependency prove a store exists?** No; the inspected dashboard stores folder is empty.
240. **How do you prevent a page from freezing on a very large list?** Consider pagination, virtualization and reducing unnecessary rendering.

## Next.js request flow and boundaries

241. **What is a route segment?** A part of the App Router hierarchy represented by a folder.
242. **What does a nested layout provide?** Shared UI for the route segment below it.
243. **What does `not-found.tsx` generally represent?** UI shown when a matching not-found condition is triggered.
244. **What does `error.tsx` generally provide?** A segment-level error UI for supported runtime failures.
245. **Why should a loading fallback be meaningful?** Users need feedback while a slow segment or request resolves.
246. **What is a client/server boundary?** The point where server-rendered code passes serializable data to client-side code.
247. **Why avoid passing a database client to a Client Component?** It is server-only infrastructure and not an appropriate serializable UI prop.
248. **What data should be passed to a client component?** Only the serializable values needed for its interactive behavior.
249. **What is a server action conceptually?** A server-executed function exposed through supported framework mechanisms for mutations.
250. **Must a server action authorize a mutation?** Yes; it must authenticate, authorize and validate like any server entry point.
251. **Can an HTTP route use both `GET` and `POST` handlers?** Yes, by exporting supported method handlers in its route file.
252. **What should an API handler validate?** Input shape, required fields and relevant business constraints.
253. **Why should API responses not return a raw database record automatically?** It may contain fields the caller should not receive.
254. **What is caching?** Reusing a prior result to reduce repeated computation or requests.
255. **What is cache invalidation?** Making cached data stale or removing it after underlying data changes.
256. **Why can shared caching be dangerous for private data?** Incorrect cache keys or scope can expose one user's data to another.
257. **What is a deployment environment?** The configured runtime context, such as development, staging or production.
258. **What is the difference between build-time and runtime configuration?** Build-time values are consumed during build; runtime values are read while the app runs.
259. **What is a browser bundle?** JavaScript and other assets delivered to and executed by the browser.
260. **Why inspect the network and server logs when debugging a route?** They show request details, response status and server-side failure context.

## TypeScript design and contracts

261. **What does structural typing mean?** Compatibility is based on a value's shape rather than its declared name.
262. **What is an optional property?** A property that may be absent from an object.
263. **What does `keyof` produce?** A union of the property names of a type.
264. **What does `typeof` do in a type position?** It obtains the type of a value.
265. **What is `Partial<T>`?** A mapped type making the properties of `T` optional.
266. **What is `Pick<T, K>`?** A type containing selected properties from `T`.
267. **What is `Omit<T, K>`?** A type containing properties of `T` except the specified keys.
268. **What is `Record<K, V>`?** A type describing properties with keys `K` and values `V`.
269. **What is a type guard?** A runtime check that narrows a value's TypeScript type.
270. **Why check a value before using a property?** Network input and other unknown data may not have the expected shape.
271. **What is a function return type useful for?** It documents and checks the function's output contract.
272. **What does `Promise<T>` represent?** An asynchronous result that can resolve to a value of type `T`.
273. **Why model a failed operation separately from success?** Callers can handle each result explicitly and safely.
274. **What does an exhaustive `switch` provide?** It helps ensure every member of a union is handled.
275. **What does `never` represent?** A type with no possible values, useful for unreachable or exhaustive cases.
276. **Why define interfaces at a persistence boundary?** To let business logic depend on operations rather than a database vendor.
277. **What is the purpose of `tsconfig.json`?** It controls TypeScript compiler options and included files.
278. **What does the dashboard's `@/*` alias refer to?** Paths under its `src` directory.
279. **Why should a generic response still be validated at runtime?** A generic type parameter does not verify actual network data.
280. **What is the danger of `as any`?** It disables useful type checking for the affected value.

## UI component and accessibility design

281. **What is a headless component library?** A library providing behavior and accessibility building blocks without requiring a fixed visual design.
282. **What does a component prop API define?** The component's supported inputs, callbacks and configuration.
283. **Why keep a shared component's API small?** It reduces coupling and makes behavior easier to understand and maintain.
284. **What is a presentational component?** A component focused mainly on rendering supplied data and callbacks.
285. **What is a domain component?** A component representing a business concept, such as a work-order card.
286. **What should an error summary provide?** A clear summary and, where possible, links or focus guidance to invalid fields.
287. **Why use semantic HTML?** Native elements provide meaning and built-in browser and accessibility behavior.
288. **When should a link be used instead of a button?** Use a link for navigation and a button for an action.
289. **What is a focus-visible indicator?** A visual cue showing which control has keyboard focus.
290. **Why should interactive controls have adequate contrast?** Users must be able to perceive controls and their text.
291. **How can disabled controls affect usability?** They may be undiscoverable or inaccessible; explain prerequisites when practical.
292. **What is an ARIA live region used for?** Announcing dynamic content changes to assistive technology.
293. **When should ARIA replace semantic HTML?** Prefer native semantics first; add ARIA only when needed.
294. **What should a table header identify?** The meaning of the data in its associated row or column.
295. **Why does a sortable table need an accessible sort indicator?** Users should know the current sort state without relying on appearance alone.
296. **What should a chart provide beyond graphics?** Accessible labels and, when needed, a text summary or equivalent data table.
297. **What is the role of `styles/index.css` in the UI package?** It is the exported stylesheet entry point.
298. **Why are CSS files marked as side effects in the UI package?** To help bundlers preserve style imports during tree-shaking.
299. **What is a design-system variant?** A defined visual or behavioral option such as button size or intent.
300. **How should shared components handle application-specific actions?** Accept callbacks or data through props instead of hard-coding workflows.

## Authentication and security scenarios

301. **Why should a login response avoid revealing whether an email exists?** Different messages can enable account enumeration.
302. **Why use a dedicated password-hashing algorithm?** Password hashing needs configurable cost and appropriate resistance to guessing.
303. **Is general-purpose SHA-256 suitable as a password hash by itself?** No; use a dedicated algorithm such as Argon2id or scrypt.
304. **What is a password salt?** A unique value combined with a password before password hashing.
305. **What is session fixation?** An attack that causes a user to authenticate using a session identifier known to an attacker.
306. **Why rotate a session identifier at authentication?** It reduces the risk of session fixation.
307. **What is an HttpOnly cookie?** A cookie unavailable to JavaScript through normal browser cookie APIs.
308. **What is a Secure cookie?** A cookie restricted to secure transport as defined by browser cookie rules.
309. **What does SameSite help mitigate?** Certain cross-site request scenarios, including some CSRF risks.
310. **What is CSRF?** Causing a browser to send an unwanted authenticated request to another site.
311. **What is XSS?** Injection of executable content into a context where another user views it.
312. **How can XSS risk be reduced?** Escape output, avoid unsafe HTML, validate inputs and apply defense-in-depth controls.
313. **Why should OAuth client secrets stay on the server?** They are confidential credentials and must not be sent to browsers.
314. **Why validate OAuth callback state?** To bind a callback to the initiating authentication request and reduce CSRF risk.
315. **What is authorization policy composition?** Evaluating multiple rules to decide whether an operation is allowed.
316. **What does the auth authorization service check before policies?** Active status, an action and the required permission.
317. **What is a deny-by-default approach?** Access is denied unless it is explicitly allowed.
318. **Why can roles in a long-lived token become stale?** The user's current permissions may change after the token was issued.
319. **What should happen when a user's account is disabled?** Future access should be denied and active sessions handled according to policy.
320. **Why should session expiration be checked server-side?** Client-controlled data cannot be trusted to enforce access duration.

## JSON Schema and validation scenarios

321. **What does `properties` describe in an object schema?** The schemas associated with named object properties.
322. **What does `enum` constrain?** The value must match one of the specified allowed values.
323. **How does this form resolver treat a nonempty enum?** It resolves it to a select field.
324. **How does this resolver treat `writeOnly`?** It resolves the schema to a password field before checking enum or type.
325. **How does the resolver handle a boolean schema?** It selects a checkbox field.
326. **How does the resolver handle an email-formatted string?** It selects an email field.
327. **What happens when no field type can be resolved?** The renderer displays an unsupported-field alert.
328. **What is the purpose of a schema `default`?** It describes a default value; actual application behavior depends on the implementation.
329. **Why not assume AJV inserts defaults automatically?** The relevant AJV option must be configured; schema metadata alone does not guarantee mutation.
330. **What does `minItems` express?** The minimum allowed number of items in an array.
331. **What does `maxItems` express?** The maximum allowed number of items in an array.
332. **How does the array renderer use minimum and maximum counts?** It limits remove and add controls based on those values.
333. **What does `additionalProperties` control?** Whether object properties not otherwise described by the schema are allowed.
334. **What is an AJV error keyword?** The schema constraint that failed, such as `required`.
335. **Why transform AJV error paths?** Form libraries need errors associated with the corresponding field names.
336. **What is JSON Pointer escaping?** A convention where `~1` represents `/` and `~0` represents `~` in path segments.
337. **Why should custom widget names be validated?** Invalid or missing names should produce a clear error rather than fail silently.
338. **What is the difference between `disabled` and `readOnly`?** Disabled controls generally cannot interact; read-only controls typically permit viewing but not editing.
339. **Why test nested object forms?** To verify field paths, validation and updates work for nested values.
340. **Why test array add and remove boundaries?** To verify UI and validation honor item-count constraints.

## Prisma, PostgreSQL and API design

341. **What is a relational database?** A database organizing data into related tables.
342. **What is a database constraint?** A rule enforced by the database, such as uniqueness or referential integrity.
343. **Why enforce uniqueness in the database?** Concurrent requests can bypass application-only duplicate checks.
344. **What is a unique index or constraint?** A database rule preventing duplicate values for specified columns.
345. **What is a database connection pool?** A managed set of reusable database connections.
346. **Why limit database connections?** Databases have finite resources and too many connections can degrade availability.
347. **What is a schema migration rollback?** Restoring a previous database state or applying a corrective migration after a change.
348. **Why review a migration before production deployment?** It can affect existing data, locks, compatibility and availability.
349. **What is a seed script?** A script that populates initial or development data.
350. **What is the difference between migrations and seeding?** Migrations manage versioned database changes; seeds populate records.
351. **Why use transactions for multi-step updates?** To keep related changes consistent if one step fails.
352. **What is a race condition?** A result that depends on the timing of concurrent operations.
353. **How can a stock decrement avoid overselling?** Use an atomic conditional database update or an appropriate transaction strategy.
354. **Why should a tenant ID be checked in database queries?** To prevent one tenant accessing another tenant's records.
355. **What is the principle of least data exposure?** Return only the fields needed by the authorized caller.
356. **What is a REST resource?** A domain entity or collection identified and manipulated through a consistent HTTP interface.
357. **When is `GET` generally used?** To retrieve a representation without requesting a state-changing operation.
358. **When is `POST` generally used?** To submit data for processing or creation where the target defines the operation.
359. **When is `PATCH` generally used?** To apply a partial modification to a resource.
360. **What should an API do with invalid input?** Return an appropriate client error without performing the invalid operation.

## Testing, delivery and operational questions

361. **What is a regression test?** A test that catches the reappearance of a previously fixed defect.
362. **What is an integration boundary?** A point where components or external systems interact.
363. **Why mock a repository in a unit test?** To isolate business logic from the database and control test conditions.
364. **Why also test a real repository adapter?** A mock cannot verify actual queries, constraints or database behavior.
365. **What should an authentication test cover?** Successful login, invalid credentials, inactive users and relevant authorization failures.
366. **What should a session expiry test control?** The current time and expiration timestamp.
367. **What should a form validation test cover?** Valid data, invalid fields, nested errors and unsupported cases.
368. **What should a UI accessibility test cover?** Roles, names, keyboard interaction, focus and meaningful feedback.
369. **What is an end-to-end test?** A test of a user workflow across the running application and relevant integrations.
370. **Why are end-to-end tests not a replacement for unit tests?** They are usually slower and less precise when identifying a failure.
371. **What is a test fixture?** Predictable data or state prepared for a test.
372. **What is continuous integration?** Automatically building and checking changes as they are integrated.
373. **What does linting check?** Configured code-quality and style rules; it does not prove correctness.
374. **What does formatting do?** Applies consistent presentation rules to source files.
375. **What does a pre-commit hook do?** Runs configured checks or actions before a commit is created.
376. **Why should secrets not be committed?** Repository history and copies can expose them beyond their intended audience.
377. **What should happen if a committed secret is exposed?** Revoke or rotate it and follow the organization's incident process.
378. **What is a dependency vulnerability update?** A dependency change intended to address a known security issue.
379. **Why test after dependency upgrades?** Behavior, types and integrations can change even when installation succeeds.
380. **What is a reproducible installation?** An installation that resolves consistently from the declared manifests and lockfile.
381. **Why use separate development and production configuration?** The environments have different credentials, data and operational requirements.
382. **What is a readiness check?** A signal indicating whether an instance can receive traffic.
383. **What is a liveness check?** A signal indicating whether a process should be considered alive or restarted.
384. **What is graceful shutdown?** Stopping new work and releasing resources while allowing in-flight work to finish when possible.
385. **Why set request timeouts?** To limit resource use and prevent indefinite waiting on unavailable services.
386. **What is retry backoff?** Increasing the delay between retries to reduce pressure on a failing dependency.
387. **Why should non-idempotent operations be retried carefully?** A retry can create duplicate effects if the first request succeeded.
388. **What is a correlation ID?** An identifier used to connect related events or requests in logs.
389. **Why use structured log fields?** They make logs easier to filter, aggregate and correlate.
390. **What is a service-level objective?** A measurable target for an aspect of service reliability.
391. **What is an SLA?** An agreement describing service commitments and possibly consequences when they are not met.
392. **How is an SLA different from an SLO?** An SLA is a service agreement; an SLO is an operational target.
393. **What is a deployment rollback?** Returning to a previous application version or otherwise reversing an unsuccessful release.
394. **Why must application and database changes be coordinated?** Different deployed versions may temporarily share the same database schema.
395. **What is backward-compatible database migration?** A change that allows old and new application versions to coexist during rollout.
396. **How should an incident be investigated?** Establish impact, inspect correlated evidence, mitigate, and document root cause and follow-up.
397. **Why should monitoring include user-visible failures?** Infrastructure health alone does not show whether workflows succeed.
398. **What is an error budget?** The amount of unreliability permitted while still meeting an SLO.
399. **Can declared dependencies prove production readiness?** No; implementation, configuration, testing and operations must be verified.
400. **How would you explain this project's current architecture in an interview?** Describe the five packages and declared dependencies, then distinguish implemented libraries from the starter dashboard.
