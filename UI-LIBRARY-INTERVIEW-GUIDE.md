# UI Library Interview Questions and Answers

This guide contains 100 questions about React UI libraries, with examples from
`demo-ui-components`. General recommendations are distinguished from verified
features of this repository. A declared dependency does not, by itself, prove
that a component or integration uses it.

## 1. UI library fundamentals

**Q1. What is a UI component library?**  
A UI component library is a collection of reusable interface elements, such as
buttons, dialogs and tables. It provides consistent building blocks for
multiple pages or applications.

**Q2. What is the difference between a UI library and a design system?**  
A UI library supplies reusable code. A design system is broader: it can include
design principles, visual tokens, accessibility guidance and component usage
rules as well as code.

**Q3. Why build a shared UI library?**  
It reduces duplication and helps applications use consistent behavior and
styling. Shared fixes can also improve multiple consumers at once.

**Q4. What is a UI primitive?**  
A primitive is a foundational component such as a button, input or label.
More specialized components can be composed from these primitives.

**Q5. What is a domain component?**  
It represents a business concept, such as an asset card or work-order status.
It typically combines generic UI elements with domain-specific presentation.

**Q6. What is the role of `demo-ui-components`?**  
It provides shared React components, hooks, providers, styles and utilities.
Its component folders include both basic UI controls and service-operation
domain components.

**Q7. What is a component's public API?**  
It is the supported set of props, events, exports and behavior that consumers
can rely on. A stable API reduces breaking changes for applications.

**Q8. Why should a shared component avoid hard-coded business workflows?**  
Hard-coded workflows make it difficult to reuse the component in different
contexts. Prefer passing data and action callbacks through a clear API.

**Q9. What is component composition?**  
Composition builds complex interfaces from smaller components. For example, a
work-order card can combine a card container, status badge and action button.

**Q10. How is a component library different from an application page?**  
A component library provides reusable pieces. An application page combines
those pieces with routing, data fetching and business-specific behavior.

## 2. Package structure and dependencies

**Q11. How is the UI package exposed to other workspace packages?**  
Its `package.json` defines an export map, and the dashboard declares it as a
workspace dependency. Consumers can use supported package entry points.

**Q12. What is a package export map?**  
It specifies which import paths a package exposes. This creates a clear boundary
between supported public entry points and internal files.

**Q13. What are the UI package's main export subpaths?**  
Its manifest declares subpaths for components, hooks, providers, styles, types
and utilities, in addition to the main package entry point.

**Q14. What is an `index.ts` barrel file?**  
It re-exports selected items from a directory. This makes imports shorter and
helps define a package's public surface.

**Q15. What is a peer dependency?**  
It expresses that the consuming project must provide a compatible package.
The UI library declares React, React DOM and Tailwind CSS as peers.

**Q16. Why is React commonly a peer dependency of a component library?**  
Sharing a compatible React installation helps avoid multiple incompatible React
copies and keeps the application responsible for its React version.

**Q17. What does `workspace:*` mean in the dashboard manifest?**  
It instructs pnpm to resolve the dependency from the local workspace. It does
not prove that the dashboard currently renders the library's components.

**Q18. What does the UI package's `build` script currently do?**  
It runs `tsc --noEmit`, which checks types without producing a compiled
JavaScript distribution.

**Q19. Why does the manifest list CSS under `sideEffects`?**  
It tells compatible bundlers that CSS imports have side effects and should not
be discarded solely as unused JavaScript exports.

**Q20. What is the difference between a declared dependency and actual usage?**  
A manifest declares availability or compatibility. Source imports and runtime
behavior show whether and how the application actually uses it.

## 3. React and TypeScript component design

**Q21. What are component props?**  
Props are inputs supplied by a parent component. A reusable component should
document and type its expected inputs and callbacks.

**Q22. Why type component props with TypeScript?**  
Types help consumers discover supported properties and catch incompatible
values during development. They do not replace runtime validation of
untrusted external data.

**Q23. What does extending `React.ButtonHTMLAttributes<HTMLButtonElement>` provide?**  
It gives the button component types for standard button attributes and event
handlers, such as `disabled` and `onClick`.

**Q24. What is a controlled component?**  
Its value is provided by its parent, which also handles changes. For example, a
controlled select receives a value and an `onValueChange` callback.

**Q25. What is an uncontrolled component?**  
It maintains its own state or relies on DOM-managed state. A default value
typically sets the initial state rather than controlling every update.

**Q26. Why should a component not switch between controlled and uncontrolled modes?**  
Changing ownership during its lifetime can cause inconsistent behavior and
React warnings. Decide which component owns the state.

**Q27. What is a callback prop?**  
It is a function passed by a parent to respond to an event. For example,
`onSelect` can report which table row was selected.

**Q28. Why forward a ref from a reusable component?**  
It allows a consumer to perform appropriate imperative operations, such as
focusing an input or button. The project's button uses `React.forwardRef`.

**Q29. What is a generic table component?**  
It accepts a type parameter describing its row data. This lets TypeScript check
that columns and table data use compatible shapes.

**Q30. What is the benefit of `children` in a component API?**  
It lets consumers compose content within a shared structure without the
component needing to know every possible child.

## 4. Button implementation and variants

**Q31. How does this package define button styles?**  
`button.tsx` uses `class-variance-authority` to combine base classes with
variant and size choices.

**Q32. What is a component variant?**  
It is a named styling choice that communicates intended emphasis or behavior,
such as `default`, `outline` or `destructive`.

**Q33. Which button sizes are defined in this project?**  
The implementation defines `default`, `sm`, `lg` and `icon`.

**Q34. What is `class-variance-authority` useful for?**  
It organizes base classes, variants and defaults in one definition. It can
also expose variant types to TypeScript.

**Q35. What does the project's `Button` use as its default HTML type?**  
It defaults to `type="button"`. A submit button must be explicitly given
`type="submit"` when it should submit a form.

**Q36. Why is the default button type important inside forms?**  
An ordinary HTML button defaults to submit behavior if no type is specified.
Using `type="button"` for non-submit actions avoids accidental form submissions.

**Q37. What is the button's `asChild` prop for?**  
It uses Radix `Slot` so the button's styling and props can be composed with a
child element rather than always rendering a native button.

**Q38. When using `asChild`, who is responsible for correct semantics?**  
The developer must choose an appropriate child. For example, use a link for
navigation and ensure its disabled or interaction behavior is appropriate.

**Q39. What is a focus-visible style?**  
It provides a visible indication when an element has focus under the browser's
focus-visible rules, helping keyboard users locate the active control.

**Q40. How should a destructive button be used?**  
Use it to visually identify a potentially harmful action, but also provide
appropriate confirmation, authorization and error handling.

## 5. Tailwind CSS and class utilities

**Q41. What is Tailwind CSS?**  
It is a utility-first CSS framework. Developers compose utility classes to
express layout, spacing, color and other styles.

**Q42. What is a responsive Tailwind utility?**  
It applies a style at a specified breakpoint, such as a grid changing its
column count at larger screen widths.

**Q43. What does `clsx` do?**  
It combines class names conditionally. For example, it can add a class only
when an error state is active.

**Q44. What does `tailwind-merge` do?**  
It resolves conflicting Tailwind utility classes according to its rules, which
can make consumer overrides more predictable.

**Q45. What does the project's `cn` helper do?**  
It passes inputs to `clsx` and then to `twMerge`, combining conditional class
names and resolving supported Tailwind conflicts.

**Q46. Why expose a `className` prop?**  
It allows consumers to make supported presentation adjustments without editing
the shared component. The component should still preserve its core semantics.

**Q47. What are design tokens?**  
They are reusable design values such as colors, spacing and border radii.
Tokens make visual changes more consistent across components.

**Q48. How does the UI package define theme colors?**  
Its Tailwind configuration maps named colors to CSS variables, allowing theme
values to be changed without rewriting every component.

**Q49. Why must a consuming application include library styles correctly?**  
JavaScript components alone do not guarantee that required CSS is present.
The consumer should follow the library's exported stylesheet and build setup.

**Q50. Does adding Tailwind classes guarantee accessibility?**  
No. Styling must be combined with correct semantics, keyboard behavior,
contrast and testing.

## 6. Radix UI and accessible primitives

**Q51. What is Radix UI?**  
Radix UI provides composable React primitives for interface patterns such as
dialogs, menus and selects, with built-in behavioral and accessibility support.

**Q52. What does “headless” or “unstyled” mean in a component library?**  
It generally means behavior and structure are provided without enforcing a
complete visual design. The application supplies its own styles.

**Q53. Does using Radix automatically make the whole application accessible?**  
No. Labels, content, keyboard flow, colors and composition still need review
and testing in the actual application.

**Q54. What is a dialog?**  
A dialog is a window-like interface used for focused interaction, such as
editing an item or confirming an action.

**Q55. What should happen to focus when a modal dialog opens?**  
Focus should move to a suitable element inside the dialog so keyboard and
assistive-technology users can interact with it.

**Q56. What should happen to focus when a dialog closes?**  
It should normally return to the triggering control or another logical
destination if the trigger no longer exists.

**Q57. What is an alert dialog?**  
It is a dialog pattern for an important message or decision that requires
attention, such as confirming a destructive operation.

**Q58. Why is a dropdown menu different from a select field?**  
A menu generally presents actions; a select generally chooses a value in a
form. Their semantics and keyboard expectations differ.

**Q59. What is the purpose of Radix `Slot`?**  
It composes props and behavior onto a child element, enabling patterns such as
the project's button `asChild` prop.

**Q60. Why should dialogs, menus and popovers be keyboard-tested?**  
Focus movement, dismissal and navigation are essential to usability and can
be affected by how primitives are composed.

## 7. Forms and validation

**Q61. What is React Hook Form?**  
It is a React form library for managing registration, values, validation and
submission. The UI package declares it as a dependency.

**Q62. What is a form field wrapper?**  
It groups the visual and semantic pieces of a field, such as a label, control,
description and validation message.

**Q63. Why must a label be associated with an input?**  
The association communicates the field's purpose to assistive technology and
allows users to activate the input by clicking its label.

**Q64. What is an error summary?**  
It presents form-level validation problems in one place. Where practical, it
should help users find the fields requiring correction.

**Q65. What is the difference between a disabled and a read-only field?**  
A disabled control generally cannot be interacted with and is normally
excluded from native form submission; a read-only value can usually be focused
and submitted, where the element supports read-only behavior.

**Q66. Why should validation happen on both client and server?**  
Client validation provides immediate feedback. Server validation is required
because browser requests can be modified or bypassed.

**Q67. How should an invalid field communicate its error?**  
Show a clear message, connect it to the input programmatically and avoid relying
only on color or an icon.

**Q68. What is the benefit of reusable form actions?**  
Shared action containers can keep button placement and spacing consistent
across different forms.

**Q69. How should a form handle a failed save?**  
Keep the user's input when possible and show a useful error with a way to retry
or correct the problem.

**Q70. Does hiding a form field protect its value?**  
No. A caller can change the request directly. The server must validate and
authorize every submitted value.

## 8. Tables, filters and drag-and-drop

**Q71. What is TanStack Table?**  
It is a headless table library that supplies table logic and state while leaving
the application responsible for rendering and styling.

**Q72. How does this project's `DataTable` define its rows?**  
It accepts generic data and column definitions, then uses TanStack Table to
construct and render the row model.

**Q73. What table features are implemented in the inspected component?**  
It supports configurable sorting, pagination, page size, a loading state and an
empty state. The shown implementation manages sorting state within the component.

**Q74. Is the inspected pagination automatically server-side?**  
No. The component uses TanStack's pagination row model over the data it
receives. Server-side pagination requires a separate integration design.

**Q75. Why distinguish loading from an empty table?**  
Loading means a result is still pending; empty means a completed result has no
rows. Users need different feedback for each situation.

**Q76. What is a sortable table header?**  
It is a header that allows users to change sort order. Its current state should
also be communicated accessibly, not just with an arrow icon.

**Q77. What is a filter bar?**  
It groups controls that narrow a dataset, such as a search input and status
selector. The application decides how those filters affect data.

**Q78. Why debounce a search input?**  
It can reduce repeated work or network requests while the user is typing.
Pending and stale requests still need appropriate handling.

**Q79. What is `@dnd-kit` used for?**  
It is a toolkit for drag-and-drop interactions in React. The UI package declares
it, but an installed dependency alone does not establish a working drag flow.

**Q80. What should an accessible drag-and-drop interaction provide?**  
Support suitable keyboard interaction, meaningful announcements and an
alternative when dragging is difficult or unavailable.

## 9. Themes, hooks and domain components

**Q81. What is a theme provider?**  
It supplies theme configuration or state to descendant components. It can
support choices such as light and dark appearance.

**Q82. What does this project's `UIProvider` wrap?**  
It wraps its children in the package's `ThemeProvider` and forwards the
optional theme configuration.

**Q83. Why should light and dark themes both be tested?**  
Text, borders, focus indicators and statuses need adequate contrast and
readability in each supported appearance.

**Q84. What is a custom React hook?**  
It is a function beginning with `use` that composes hooks to share stateful
logic between components.

**Q85. What does this project's `useDebounce` hook do?**  
It returns a value updated after a delay and clears the pending timer when its
input or delay changes or the component is cleaned up.

**Q86. What is a media-query hook useful for?**  
It lets a component respond to a browser media query when behavior, rather than
only styling, needs to change with the environment.

**Q87. What is an outside-click hook useful for?**  
It can notify a component when a user interacts outside a referenced element.
Keyboard dismissal and focus behavior still need separate consideration.

**Q88. What is the purpose of an asset or customer card?**  
It presents a compact, reusable view of a domain record. The consuming
application supplies the actual record and handles relevant actions.

**Q89. What should a shared work-order status component avoid?**  
It should not assume that its visual display grants permission or updates the
database. The application must enforce and execute the actual workflow.

**Q90. How can chart components remain usable for more users?**  
Provide meaningful labels and, when needed, a text summary or equivalent data
table rather than relying only on visual color or shapes.

## 10. Accessibility, testing and maintenance

**Q91. What is semantic HTML?**  
It uses elements according to their meaning, such as buttons for actions and
links for navigation. Native elements provide useful built-in behavior.

**Q92. Why should icon-only buttons have accessible names?**  
An icon may not convey its purpose to screen-reader users. Supply meaningful
text or an appropriate accessible label.

**Q93. Why should status not be communicated only through color?**  
Some users cannot perceive the color distinction. Include text, icons or
another meaningful cue as well.

**Q94. What is a component unit test?**  
It checks focused behavior of a component, such as invoking a callback when a
button is activated or displaying a validation message.

**Q95. What should an integration test verify for a shared component?**  
It should verify that the component works with its real surrounding pieces,
such as a form library, provider or application page.

**Q96. How should a dialog be tested?**  
Check its accessible name, opening and closing, keyboard interaction, focus
movement and the effect of confirm and cancel actions.

**Q97. How should a generic table be tested?**  
Cover rendering, empty and loading states, sorting, pagination and accessible
controls using representative data.

**Q98. Why is visual regression testing useful?**  
Screenshots can reveal unintended layout or styling changes. Visual checks
should complement, not replace, behavioral and accessibility tests.

**Q99. What is a breaking change in a component library?**  
It is a change that requires consumers to update their code or behavior, such
as removing a prop or changing a component's expected contract.

**Q100. How would you explain this UI package in an interview?**  
Describe its reusable React components, TypeScript APIs, Radix primitives,
Tailwind styling, hooks and domain components. Distinguish implemented library
code from dashboard integration that has not yet been verified.

## Project files to review

- [UI package manifest](packages/demo-ui-components/package.json)
- [Button implementation](packages/demo-ui-components/src/components/ui/button.tsx)
- [Data table](packages/demo-ui-components/src/components/data-table/data-table.tsx)
- [Class-name helper](packages/demo-ui-components/src/utils/cn.ts)
- [UI provider](packages/demo-ui-components/src/providers/ui-provider.tsx)
- [Tailwind configuration](packages/demo-ui-components/tailwind.config.ts)
- [Component exports](packages/demo-ui-components/src/components/index.ts)
