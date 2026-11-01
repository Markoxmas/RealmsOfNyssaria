---
name: react-code
description: >-
  Write React components and hooks following the official Rules of React
  (react.dev). Use when authoring or reviewing UI in Realms of Nyssaria:
  components, pages, custom hooks, effects, and event handlers.
---

# React code (Rules of React)

Summarized from the [Rules of React](https://react.dev/reference/rules). Breaking these rules causes bugs and non-idiomatic UI; treat them as requirements, not suggestions.

**This project:** React 19, function components only, TypeScript, Tailwind. Pages live in `src/pages/`, presentational pieces in `src/components/`. Keep game rules out of components—use props, Redux, and `src/lib/` (see [architecture.md](../../../docs/architecture.md)).

Use [Strict Mode](https://react.dev/reference/react/StrictMode) in development when feasible. Consider `eslint-plugin-react-hooks` to enforce hook rules.

---

## 1. Components and Hooks must be pure

Render must be **idempotent**: same props, state, and context → same UI.

| Rule | Practice |
| --- | --- |
| No side effects in render | No fetches, subscriptions, `document.title`, or global mutations during render |
| No non-idempotent calls in render | Avoid `Date.now()`, `Math.random()`, incrementing globals in the component body |
| Props and state are immutable | Never mutate `props` or state variables; copy and use `setState` |
| Don’t mutate hook args or return values | Treat values passed into/out of custom hooks like props |
| Don’t mutate after JSX uses a value | Build final objects **before** passing them into JSX |

**Where side effects belong:**

- **Event handlers** (`onClick`, `onSubmit`) for user-driven updates
- **`useEffect`** (or similar) to sync with external systems, timers, subscriptions—after render
- Non-idempotent values (e.g. current time): state + effect or handler, not bare `new Date()` in render

**Local mutation during render is OK** for values created **inside** that render (e.g. building a local array of JSX nodes). Do not mutate values created **outside** the component or reused across renders.

---

## 2. React calls Components and Hooks

| Rule | Practice |
| --- | --- |
| Components only in JSX | Never `MyComponent()` as a normal function call |
| Hooks only inside React | Don’t pass hooks around as values or call them from plain JS |

React decides **when** to render; you declare **what** the UI should be.

---

## 3. Rules of Hooks

Hooks (names starting with `use`) only run while React is rendering a function component or custom hook.

**Do:**

- Call hooks at the **top level** of the component or custom hook
- Call hooks **before** any early `return`

**Don’t:**

- Hooks inside `if`, loops, `try/catch`, or after conditional returns
- Hooks in event handlers, class components, or callbacks passed to `useMemo` / `useEffect` / `useReducer`

Custom hooks **may** call other hooks; they must follow the same rules.

---

## Project habits

- **One component per file**; split when a file grows past ~300 lines ([tech-stack.md](../../../docs/tech-stack.md)).
- **Presentational components** receive data and callbacks; dispatch Redux actions in handlers or thin wrappers, not buried in deep children without need.
- **Form field state** stays local (`useState`) unless it must be global—see [redux-code/SKILL.md](../redux-code/SKILL.md) for store vs local UI state.
- Prefer **`useAppSelector` / `useAppDispatch`** from `@/app/hooks` instead of raw react-redux imports.
- **Keys** on lists: stable ids from data, not array index when items reorder.

---

## Quick review checklist

```text
- [ ] Render is pure (no side effects, no Date.now()/random in render body)
- [ ] State/props updated only via setters / new objects, never in-place mutation
- [ ] Hooks only at top level of component/custom hook
- [ ] Components used as <Component />, not Component()
- [ ] Side effects in handlers or useEffect, not render
```

**Further reading:** [Components and Hooks must be pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure), [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks), [React calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks).
