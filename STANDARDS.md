# Standards

These are the rules the team works to. Where they're silent, match the file you're in, then the feature folder.

1. **Extend before you build.** Use the design-system components. If one nearly fits, extend it (a prop, a slot, a category) instead of creating a near-copy. If a design asks for something the system can't express, raise it with design before diverging.
2. **Styles use tokens.** Colours, font sizes and radii come from `src/styles/`. No hex values and no `px` font sizes in components. Don't override a design-system component's internals from outside (no `:deep()` into them).
3. **Separation of concerns.**
   - Components render and handle user events.
   - Data access lives in `use<Entity>Api.js`.
   - Pure transformations (formatting, date maths) live in `src/utils/` and hold no reactive state.
   - Business rules (state groups, thresholds) are defined **once**, as close to the data as is sensible.
4. **Script order:** imports → props/emits → state → computed → functions → watchers → lifecycle.
5. **Every request has a loading state and an error path.** Failures show a toast via `utils/toast.js`.
6. **Comments explain why, not what.** One line where possible.
7. **Split a component when it has two jobs, not when it's long.** Don't create files, composables or abstractions for a single use.
8. **Server:**
   - Handlers validate input.
   - Handlers return `{ data }` or `{ error }`.
   - Derived values the client relies on are computed in one place.
