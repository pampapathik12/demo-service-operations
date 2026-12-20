# 300 React Interview Questions and Answers

This question bank covers React theory, practical patterns and interview
scenarios. Answers are concise; framework-specific behavior and APIs should
always be checked against the version used by your application.

## 1. React fundamentals

1. **What is React?** A JavaScript library for building user interfaces from components.
2. **What is a React component?** A reusable unit that describes part of the UI using inputs and, optionally, state.
3. **What is JSX?** A JavaScript syntax extension commonly used to describe React elements.
4. **Is JSX required to use React?** No; React elements can also be created without JSX.
5. **What does declarative UI mean?** You describe the desired UI for a given state rather than manually issuing every DOM update.
6. **What is a React element?** An immutable description of what React should render.
7. **What is the difference between an element and a component?** A component defines UI behavior; an element describes an instance to render.
8. **How are React components commonly written today?** As JavaScript or TypeScript functions.
9. **Why must component names start with an uppercase letter in JSX?** Lowercase tags are treated as built-in HTML or host elements.
10. **What is a component tree?** The hierarchy of components making up an interface.
11. **What is a parent component?** A component that renders another component.
12. **What is a child component?** A component rendered inside another component.
13. **What does React DOM do?** It provides React integration with the browser DOM.
14. **What is `createRoot` used for?** To create a React root for rendering an application into a DOM container.
15. **What does `root.render` do?** It schedules rendering of a React tree into the root.
16. **Can one page contain multiple React roots?** Yes; each root manages its own React tree.
17. **What is a fragment?** A way to group elements without adding an extra DOM wrapper.
18. **How do you write a fragment?** Use `<>...</>` or `<Fragment>...</Fragment>`.
19. **When must you use explicit `<Fragment>` syntax?** When passing a key to a fragment.
20. **What is the purpose of `children`?** It represents content passed between a component's opening and closing tags.

## 2. JSX and rendering

21. **How do you embed a JavaScript expression in JSX?** Place it inside curly braces.
22. **Can an `if` statement appear directly inside JSX braces?** No; use an expression or compute the result before returning JSX.
23. **How do you render conditionally?** Use JavaScript expressions such as a ternary or an `if` before the return.
24. **What does returning `null` from a component do?** It renders no output for that component.
25. **How do you render a list?** Transform data into elements, commonly using `map`.
26. **Why do mapped elements need keys?** Keys help React identify siblings across updates.
27. **What makes a good key?** A stable identifier unique among the current siblings.
28. **Why is an array index often a poor key?** Insertions, removals or reordering can cause state to follow the wrong item.
29. **Are keys passed to components as normal props?** No; pass the identifier separately if the component needs it.
30. **Are keys required to be globally unique?** No; they need to be unique among siblings.
31. **What is the risk of `{count && <Item />}` when `count` is zero?** React can render the number `0` rather than nothing.
32. **How can that zero-rendering issue be avoided?** Use an explicit Boolean condition such as `count > 0`.
33. **How does JSX represent CSS classes?** With the `className` prop.
34. **How are inline styles passed in React?** As an object using JavaScript-style property names.
35. **Why does JSX use `htmlFor` instead of `for`?** It uses the DOM property naming convention and avoids the JavaScript keyword.
36. **What is an expression?** Code that evaluates to a value.
37. **Can a component return a string or number?** Yes; React can render text and numbers.
38. **What is a portal?** A way to render children into a different DOM location while retaining their React tree relationship.
39. **Do events from a portal follow the DOM tree or React tree?** React events propagate according to the React tree.
40. **What is a typical portal use case?** Rendering a modal outside an ancestor with restrictive overflow.

## 3. Props and composition

41. **What are props?** Read-only inputs passed from a parent to a component.
42. **Can a component change its own props?** It should not mutate them; the parent supplies updated values.
43. **How do you pass a callback to a child?** Provide a function as a prop.
44. **What is a default prop value in a function component?** A default value supplied during parameter destructuring.
45. **What is prop drilling?** Passing data through intermediate components that do not directly need it.
46. **How can prop drilling be reduced?** Use composition, context or a suitable state-sharing approach.
47. **What is component composition?** Combining smaller components to build a larger interface.
48. **What is a layout component?** A component that arranges other content, often through `children`.
49. **What is a render prop?** A prop containing a function that returns UI based on supplied values.
50. **What is a higher-order component?** A function that takes a component and returns an enhanced component.
51. **Are higher-order components the only way to reuse logic?** No; custom hooks and composition are common alternatives.
52. **What is a controlled component API?** An API where the parent supplies the value and handles change events.
53. **What is an uncontrolled component API?** An API where the component or DOM manages the value internally.
54. **What is the benefit of controlled APIs?** The parent can coordinate state, validation and behavior.
55. **What is the benefit of uncontrolled APIs?** They can reduce state wiring for simple independent inputs.
56. **Why avoid copying props into state without a reason?** The copied state can become out of sync with the prop.
57. **How can a child request a parent update?** Call a callback supplied by the parent.
58. **What is one-way data flow?** Data flows from parent to child through props; changes are requested through callbacks or other state mechanisms.
59. **Why should shared component props have clear types?** Types document the contract and catch incompatible uses.
60. **What is a compound component pattern?** Related components cooperate to expose a flexible shared API, often through context.

## 4. State fundamentals

61. **What is state?** Information a component remembers between renders.
62. **How do you add state to a function component?** Call `useState` at the component's top level.
63. **What does `useState` return?** The current state value and a setter function.
64. **Does calling a state setter immediately change the current render's variable?** No; it schedules a future render with updated state.
65. **What is a state snapshot?** The values captured by a particular render and its event handlers.
66. **When should you use a functional state updater?** When the new state depends on the previous state.
67. **What happens when multiple updates are batched?** React may process them together to reduce unnecessary renders.
68. **How do you toggle a Boolean using previous state?** Use an updater such as `setOpen(previous => !previous)`.
69. **Can state contain objects or arrays?** Yes, but updates should produce new values rather than mutate existing state.
70. **How do you add an item to an array state?** Create a new array containing the existing items and the new item.
71. **How do you remove an item from an array state?** Create a filtered array that excludes it.
72. **How do you update one property of object state?** Create a new object with the previous properties and the changed property.
73. **What is derived state?** A value computed from existing props or state.
74. **Why avoid storing easily derived values?** Duplicate state can become inconsistent.
75. **What is lifting state up?** Moving shared state to the nearest common ancestor of its consumers.
76. **Where should state usually live?** As close as practical to the components that need it.
77. **What is an initial state function?** A function passed to `useState` that React calls to calculate the initial value.
78. **Why use a lazy initial state function?** To avoid recomputing an expensive initial value on every render.
79. **Can React preserve state when a component moves?** State depends on its identity and position in the rendered tree; different positions can reset it.
80. **How can a key intentionally reset component state?** Changing the component's key causes React to treat it as a different instance.

## 5. State update scenarios

81. **Why might three `setCount(count + 1)` calls increment only once?** Each call uses the same render's `count` snapshot.
82. **How do you increment three times reliably?** Queue three functional updates based on the previous value.
83. **What is a stale closure?** A function that reads values captured during an earlier render.
84. **Why can mutating an existing state object prevent an expected update?** React may see the same object reference and skip work.
85. **Does spreading an object make a deep copy?** No; nested objects remain shared unless separately copied.
86. **How do you update a nested object immutably?** Copy each changed level and replace the nested value.
87. **What is a single source of truth?** One authoritative owner for a specific piece of state.
88. **What is state colocation?** Keeping state near where it is used.
89. **When might a reducer be clearer than multiple state setters?** When related updates follow multiple actions or complex transition rules.
90. **What is a reducer?** A pure function that calculates the next state from the current state and an action.
91. **What does `useReducer` return?** The current state and a dispatch function.
92. **What is an action in reducer-based state?** A value describing an event or requested state transition.
93. **Should a reducer perform network requests?** No; reducers should remain pure.
94. **What is the benefit of an explicit action type?** It makes state transitions easier to understand and test.
95. **What is optimistic state?** A temporary UI update made before a server confirms the operation.
96. **What must an optimistic update handle?** Failure, rollback or reconciliation with the server response.
97. **When should form input state be reset?** According to the workflow, such as after a successful submission or explicit reset.
98. **Why should loading and error be modeled separately?** They describe different states and require different UI behavior.
99. **What is an impossible state?** A combination of values that should never occur under the intended workflow.
100. **How can a state machine reduce impossible states?** It represents allowed states and transitions explicitly.

## 6. Events

101. **How are event handlers passed in JSX?** As function values, such as `onClick={handleClick}`.
102. **Why is `onClick={handleClick()}` usually incorrect?** It calls the function during render rather than passing it as a handler.
103. **How do you pass an argument to an event handler?** Wrap the call in a function, such as `() => handleSelect(id)`.
104. **What does `event.preventDefault()` do?** It prevents the browser's default action when the event is cancelable.
105. **What does `event.stopPropagation()` do?** It stops further propagation of the event through the event path.
106. **Does stopping propagation prevent the default action?** No; they are separate behaviors.
107. **What is event bubbling?** Event propagation from a target toward its ancestors.
108. **What is event capture?** Event propagation from ancestors toward the target before the bubbling phase.
109. **What is a React synthetic event?** React's event object providing a consistent interface to browser events.
110. **How do you read the value of an input change?** Use the input element's current value from the event target.
111. **Why should a form handle the `submit` event?** Submission can be triggered by keyboard as well as a button.
112. **What is the default type of a button inside a form?** Typically `submit`, unless specified otherwise.
113. **How do you prevent a non-submit form button from submitting?** Set `type="button"`.
114. **What is event delegation?** Handling events at a shared ancestor rather than adding a separate native listener to each target.
115. **Can an event handler be asynchronous?** Yes; it can call or be an async function, with appropriate error handling.
116. **Why handle rejected promises in event handlers?** Otherwise failures may be unhandled and users may receive no feedback.
117. **What should a delete handler usually confirm or enforce?** The intended action, authorization and appropriate error handling.
118. **Why disable a button during a pending mutation?** It reduces accidental duplicate submissions; server-side protection may still be necessary.
119. **What is keyboard activation?** Triggering controls using keyboard interactions such as Enter or Space where appropriate.
120. **Why prefer native buttons over clickable `div` elements?** Buttons provide built-in semantics and keyboard behavior.

## 7. Effects and lifecycle

121. **What is `useEffect` for?** Synchronizing a component with an external system.
122. **When does an effect run?** After React commits a render, according to its dependency configuration.
123. **What happens when an effect has no dependency array?** It runs after every committed render.
124. **What does an empty dependency array indicate?** The effect has no reactive dependencies and is set up for the component instance.
125. **Why can an effect run more than once in development Strict Mode?** React performs additional development checks to expose missing cleanup or unsafe effects.
126. **What is an effect cleanup function?** A function that reverses or disposes of the effect's external work.
127. **When does cleanup run?** Before the effect reruns with changed dependencies and when the component unmounts.
128. **What are reactive dependencies?** Values from the component's scope used by the effect that can change between renders.
129. **Why include all required dependencies?** To keep the effect synchronized with the values it uses.
130. **What can a missing dependency cause?** Stale values or incorrect synchronization.
131. **Why is suppressing dependency warnings risky?** It can hide stale-closure bugs.
132. **Should every derived value be set in an effect?** No; calculate values during rendering when no external synchronization is needed.
133. **How do you clean up a timer?** Return a cleanup function that clears it.
134. **How do you clean up an event listener?** Remove the same listener in the cleanup function.
135. **How do you clean up a subscription?** Call the unsubscribe or disposal function provided by the subscription.
136. **Should an effect callback itself be declared `async`?** No; define and call an async function inside it so the effect returns only cleanup or nothing.
137. **How can you cancel a fetch in an effect?** Use an `AbortController` and abort it during cleanup.
138. **Does aborting guarantee a server operation was not performed?** No; the server may already have received or processed the request.
139. **What is `useLayoutEffect`?** An effect that runs after DOM updates but before the browser repaints.
140. **When should `useLayoutEffect` be used?** When DOM measurement or synchronization must occur before paint; otherwise prefer `useEffect`.

## 8. Refs and DOM access

141. **What is `useRef`?** A hook returning a persistent object with a mutable `current` property.
142. **Does changing a ref trigger a render?** No.
143. **When is a ref appropriate?** For DOM access or mutable information that does not determine rendered output.
144. **How can a ref focus an input?** Attach it to the input and call its `focus` method when appropriate.
145. **Should visible UI state usually be stored only in a ref?** No; changes that affect rendering generally belong in state.
146. **When is a DOM ref populated?** React sets it when the associated DOM node is attached.
147. **What happens to a DOM ref when its node is removed?** React clears the ref.
148. **What is an imperative handle?** A deliberately exposed set of imperative operations for a component.
149. **What does `useImperativeHandle` do?** It customizes the value exposed through a ref.
150. **Why keep imperative APIs small?** Excessive imperative control can make data flow and component behavior harder to reason about.
151. **What is a callback ref?** A function React calls when a referenced node is attached or detached.
152. **What is the traditional purpose of `forwardRef`?** To let a component receive a ref and pass it to a child or DOM node.
153. **How did ref handling change in React 19?** Function components can receive `ref` as a prop; existing `forwardRef` usage remains supported.
154. **What is a common ref use in a modal?** Managing focus when the modal opens or closes.
155. **Why should DOM measurements be done after render?** The relevant DOM node and layout need to exist before measurement.

## 9. Context

156. **What is React context?** A way to provide a value to descendants without manually passing it through every level.
157. **How do you create context?** Call `createContext` with a default value.
158. **What does a context provider do?** Supplies a value to matching consumers below it.
159. **How does a function component read context?** It can call `useContext` with the context object.
160. **When is the context default value used?** When no matching provider exists above the consumer.
161. **Is the context default value updated by itself?** No; it is a static fallback.
162. **Can a nested provider override an outer provider?** Yes; consumers read the nearest matching provider.
163. **What happens when a provider value changes?** Components consuming that context can rerender with the new value.
164. **Why might a new object provider value cause extra updates?** A new reference is treated as a changed value.
165. **How can you avoid unnecessary context updates?** Stabilize appropriate values, split contexts or colocate rapidly changing state.
166. **Does `memo` block a component's own context updates?** No; a consumer can rerender when its context changes.
167. **Is context a replacement for every state library?** No; state complexity and subscription needs determine the right approach.
168. **What are common context examples?** Theme, locale and authenticated-user information.
169. **Why should sensitive authorization be enforced on the server even if context contains roles?** Client-side values can be manipulated and do not secure server operations.
170. **How can a custom hook improve context use?** It can centralize access and report a missing required provider.

## 10. Performance and memoization

171. **What is rerendering?** React calling components again to calculate an updated UI description.
172. **Does every rerender cause a DOM change?** No; React updates the DOM only when necessary.
173. **What does `React.memo` do?** It may skip rerendering a component when its props are unchanged.
174. **How are props compared by default in `React.memo`?** React compares each prop using `Object.is`.
175. **What does `useMemo` do?** It caches a calculated value between renders while dependencies remain unchanged.
176. **What does `useCallback` do?** It caches a function reference between renders while dependencies remain unchanged.
177. **Are `useMemo` and `useCallback` correctness guarantees?** No; they are performance optimizations and code should work without relying on their caches.
178. **Why can inline object props defeat memoization?** A newly created object has a different reference on each render.
179. **Why can inline function props defeat memoization?** A newly created function has a different reference on each render.
180. **Should every component be wrapped in `memo`?** No; measure and optimize where it provides a meaningful benefit.
181. **What is list virtualization?** Rendering only the visible portion of a large list and a small surrounding area.
182. **What does the React Profiler help identify?** Rendering cost and component update behavior.
183. **Why can state colocation improve performance?** It limits how much of the component tree must respond to a state change.
184. **What is code splitting?** Loading parts of the application separately instead of sending all code immediately.
185. **What does `React.lazy` do?** It lets React load a component dynamically.
186. **What usually wraps a lazy component?** A `Suspense` boundary with an appropriate fallback.
187. **What is `useDeferredValue` useful for?** Letting a slower part of the UI lag behind an urgent update when appropriate.
188. **What is `useTransition` useful for?** Marking certain updates as non-urgent and exposing pending state.
189. **Should transitions be used to control text input values?** No; controlled input updates should remain synchronous.
190. **What is the first step before performance optimization?** Measure the actual bottleneck and establish a baseline.

## 11. Forms

191. **What is a controlled input?** An input whose value is driven by React state or another controller.
192. **What is an uncontrolled input?** An input whose current value is managed primarily by the DOM.
193. **How do you control a text input?** Provide a `value` and update it in `onChange`.
194. **How do you control a checkbox?** Provide `checked` and update it using the checked value in `onChange`.
195. **What does `defaultValue` do?** It supplies the initial value for an uncontrolled input.
196. **What does `defaultChecked` do?** It supplies the initial checked state for an uncontrolled checkbox or radio.
197. **Why avoid switching an input between controlled and uncontrolled?** It creates inconsistent ownership and React warns about it.
198. **How do you read an uncontrolled input?** Access its DOM value through a ref or form submission data.
199. **What is client-side validation?** Checking input in the browser before or during submission.
200. **Why is server-side validation still required?** Browser validation can be bypassed.
201. **What should a validation error identify?** The field and a useful description of the problem.
202. **Why should form labels be associated with controls?** They improve usability and accessibility.
203. **What is a touched field?** A field the user has interacted with, according to the form library's semantics.
204. **What is a dirty field?** A field whose value differs from its initial or default value, according to the form library.
205. **How should an application handle submission failure?** Preserve the input and show an actionable error.
206. **Why can native browser validation be useful?** It provides basic validation behavior and semantics without custom JavaScript.
207. **What is React Hook Form?** A form library for managing registration, validation and form state in React.
208. **What is a resolver in a form library?** An adapter connecting external validation to the library's error and value format.
209. **What is schema-driven form rendering?** Creating form controls from a schema describing fields and constraints.
210. **Why should a hidden field not be treated as an authorization control?** Users can still alter submitted requests.

## 12. Data fetching

211. **Where can React applications obtain data?** From APIs, server-rendered props, client caches, context or other data sources.
212. **What are common states of a data request?** Loading, success, empty and error.
213. **What is a race condition in data fetching?** Responses arrive in an order that causes outdated data to overwrite newer data.
214. **How can a component avoid stale fetch results?** Abort the earlier request or ignore results that no longer belong to the current request.
215. **What is an `AbortController`?** A browser API for signaling cancellation to supported asynchronous operations.
216. **Why should fetch errors be displayed?** Users need to know the operation failed and what they can do next.
217. **Does `fetch` reject for every HTTP error status?** No; callers should inspect the response status or `ok`.
218. **What is request caching?** Reusing a prior result to avoid repeating work.
219. **What is revalidation?** Checking whether cached data is still current and refreshing it if needed.
220. **What is optimistic mutation?** Updating the UI immediately while a server mutation is pending.
221. **What is a rollback in optimistic UI?** Restoring or reconciling state after a failed mutation.
222. **Why should a mutation show pending state?** To communicate progress and reduce duplicate actions.
223. **What is pagination?** Fetching or displaying a subset of a larger result set.
224. **Why should a search request be debounced?** To reduce requests while a user is still typing.
225. **What is an infinite scroll tradeoff?** It can make browsing continuous but complicate navigation, accessibility and restoring position.
226. **What is a loading skeleton?** A placeholder that suggests content structure while data loads.
227. **What is an empty state?** UI shown when a successful query returns no relevant results.
228. **Why should a retry be offered after a transient failure?** It gives users a direct way to recover when the operation may succeed later.
229. **Why should retries be careful for mutations?** Repeating a non-idempotent request can create duplicate effects.
230. **What is SWR?** A React data-fetching library that supports caching and revalidation.

## 13. Testing

231. **What is a component unit test?** A test of a component's behavior in isolation from unrelated systems.
232. **What is an integration test?** A test of how multiple components or services work together.
233. **What is an end-to-end test?** A test of a user workflow through a running application.
234. **What should a UI test prioritize?** Observable behavior and accessible interactions rather than implementation details.
235. **Why query an element by accessible role and name?** It resembles user interaction and checks meaningful accessibility information.
236. **What is a test fixture?** Predictable data or setup used by a test.
237. **What is a mock function?** A test function that records calls or supplies controlled behavior.
238. **When should an API be mocked in a component test?** When the test needs controlled responses without depending on a live service.
239. **Why also test against a real integration where possible?** Mocks cannot prove the actual integration works.
240. **What should a form submission test verify?** Input, validation, submission behavior and the resulting user feedback.
241. **What should a loading-state test verify?** That a meaningful loading indicator appears while data is pending.
242. **What should an error-state test verify?** That the user receives appropriate feedback and recovery options.
243. **How do fake timers help test debounce?** They allow deterministic advancement of time without waiting in real time.
244. **Why avoid asserting internal component state directly?** Tests become brittle and may not reflect user-visible behavior.
245. **What is an accessibility test limitation?** Automated checks cannot replace manual keyboard and assistive-technology testing.
246. **What does `act` help with in React tests?** It ensures relevant React updates are processed before assertions.
247. **Why should asynchronous UI assertions wait for the expected state?** Rendering and requests may complete after the initial assertion point.
248. **What is a regression test?** A test intended to prevent a previously observed defect from returning.
249. **What should an optimistic update test include?** Immediate UI change plus success and failure reconciliation.
250. **Why should tests be deterministic?** Intermittent failures reduce confidence and make real defects harder to diagnose.

## 14. Accessibility

251. **What is semantic HTML?** HTML that conveys the meaning and purpose of content through appropriate elements.
252. **Why use a native button for an action?** It includes expected keyboard and accessibility behavior.
253. **Why use an anchor for navigation?** It provides native link semantics and browser navigation behavior.
254. **What is an accessible name?** The name assistive technology uses to identify an element.
255. **How can an icon-only button receive an accessible name?** Provide an appropriate label such as `aria-label`.
256. **What does `aria-live` do?** It indicates that dynamic updates should be announced by assistive technology.
257. **What is focus management?** Deliberately controlling where keyboard focus goes during interface changes.
258. **What should happen when a modal opens?** Focus should move to a suitable element inside it.
259. **What should happen after a modal closes?** Focus should normally return to a sensible trigger or destination.
260. **Why should status not be shown by color alone?** Some users cannot distinguish the colors; use text or another indicator too.
261. **What is keyboard accessibility?** The ability to operate the interface using a keyboard.
262. **Why should focus indicators remain visible?** Keyboard users need to know which control is active.
263. **What is a skip link?** A link that lets keyboard users bypass repeated navigation and reach main content.
264. **Why use proper heading order?** It helps users understand and navigate the page structure.
265. **When should ARIA be used?** When native HTML semantics are insufficient for the required behavior.
266. **Does adding an ARIA role implement keyboard behavior?** No; behavior must also be implemented when native elements do not provide it.
267. **What should an image's alternative text convey?** Its meaningful purpose or content in context.
268. **When can an image use empty alternative text?** When it is decorative and adds no meaningful information.
269. **Why should form errors be programmatically associated with inputs?** Assistive technology can then communicate the relevant error with the field.
270. **What is an accessible loading message?** Text or a status announcement that communicates ongoing work to users.

## 15. Advanced concepts and project scenarios

271. **What is reconciliation?** React's process for updating a rendered tree when element descriptions change.
272. **What determines whether React preserves component state?** Component identity and position in the tree, including keys.
273. **What is the render phase?** The phase where React calls components to calculate the next UI.
274. **What is the commit phase?** The phase where React applies changes and runs relevant post-commit work.
275. **Why must rendering be pure?** React may render more than once or discard work, so rendering should not cause external side effects.
276. **What is Strict Mode?** A development tool that enables additional checks for unsafe patterns.
277. **What is an error boundary?** A React mechanism for showing fallback UI when descendant rendering fails.
278. **Do error boundaries catch every error?** No; for example, ordinary event-handler and many asynchronous errors require separate handling.
279. **What is `Suspense`?** A boundary that can display fallback UI while supported child content is not ready.
280. **Does `Suspense` automatically handle every fetch inside an effect?** No; it works with supported Suspense-enabled data sources and mechanisms.
281. **What is server rendering?** Producing initial UI output on a server rather than only in a browser.
282. **What is hydration?** React attaching client behavior to server-rendered HTML.
283. **What can cause hydration mismatches?** The initial browser render differs from server output, for example due to time-dependent values.
284. **What is a React Server Component?** A component rendered in a server environment as part of a supported server-component architecture.
285. **What is a Client Component?** In a framework supporting the distinction, a component at a client boundary that can use client-side interactivity.
286. **Does a Client Component mean it can never be prerendered on the server?** No; client components may be prerendered before hydration.
287. **What is `useId` for?** Generating stable IDs suitable for accessibility relationships across rendering environments.
288. **Should `useId` generate list keys?** No; list keys should come from stable data identifiers.
289. **What is `useOptimistic` for?** Managing temporary optimistic UI state while an action is pending.
290. **What is `useActionState` for?** Managing state associated with an action, including its returned state and pending status.
291. **How can a work-order list be split into React components?** Use a page container, filters, list or table, and reusable row or card components.
292. **Where should a work-order selection be stored?** In the nearest common owner that needs it, or a suitable shared store if required.
293. **How can a dashboard avoid stale search results?** Debounce search and cancel or ignore obsolete requests.
294. **How should a customer-card component receive data?** Through a clear typed prop contract rather than directly mutating external data.
295. **How should a reusable status badge receive its label?** Through props or a documented mapping from a status value.
296. **How would you test a delete confirmation dialog?** Verify opening, keyboard interaction, cancel behavior, confirmation and error handling.
297. **How should a React page handle session expiry?** Show an appropriate session-expired flow while the server enforces authentication.
298. **Should a React component contain database credentials?** No; credentials must remain in server-side configuration.
299. **Does installing a UI library guarantee its components are integrated?** No; application code must import and use them.
300. **How should you explain React in an interview?** Describe components, declarative rendering, props, state, hooks and data flow with a concrete example.
