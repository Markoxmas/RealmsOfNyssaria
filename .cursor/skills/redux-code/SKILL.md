---
name: redux-code
description: >-
  Write Redux state and logic following the official Redux Style Guide and
  Redux Toolkit patterns. Use when authoring or reviewing slices, actions,
  selectors, persistence, and React-Redux usage in Realms of Nyssaria.
---

# Redux code (Style Guide + RTK)

Summarized from the [Redux Style Guide](https://redux.js.org/style-guide/) and aligned with [docs/tech-stack.md](../../../docs/tech-stack.md) and [docs/architecture.md](../../../docs/architecture.md).

**This project:** Redux Toolkit, single store in `src/app/store.ts`, feature slices under `src/features/`, typed hooks from `@/app/hooks`. Game simulation and parsing stay in `src/lib/`; reducers orchestrate domain events and store updates.

---

## Priority A — Essential (must follow)

| Rule | Practice |
| --- | --- |
| **Do not mutate state** | No mutating `state` or `action.payload` in app code outside RTK/Immer’s draft semantics in reducers |
| **Reducers have no side effects** | No async, timers, `fetch`, random IDs (unless acceptable in action payload), or mutating outer scope |
| **Serializable state and actions** | No functions, Promises, class instances, `Map`/`Set` in store or actions (except middleware-swallowed cases) |
| **One store per app** | Configure once; avoid importing the store except via hooks/thunks/listeners |

RTK `configureStore` + `createSlice` use Immer in reducers—write “mutating” draft logic inside reducers only.

---

## Priority B — Strongly recommended

### Structure

- **Feature folders** with slice logic colocated (`src/features/quests/questsSlice.ts`, related modules in the same folder)—“ducks” / single-file slice pattern.
- **Slice names = data**, not `usersReducer` in state keys—use `users: usersReducer` in `combineReducers` / `store`.
- **State shape by domain/data type**, not by screen (`tasks`, `inventory`, not `tasksPage`).
- **Reducers own their slice shape**—avoid blind `return action.payload` unless payload is typed and validated; prefer explicit field updates.

### Logic and actions

- **Put logic in reducers** when possible—easier tests, time-travel, fewer mutation bugs than computing full state in components.
- **Model actions as events**, not setters—e.g. `tasks/gatherQueued` with minimal payload, not `tasks/setQueue` with pre-built state from UI.
- **Meaningful action names**—`domain/eventName` (RTK default: `quests/questAccepted`).
- **One conceptual update → one dispatch** when you can; avoid long chains of sequential dispatches for a single user action.
- **Many reducers may handle one action** when modeling cross-cutting events (use sparingly but intentionally).
- **State machines** in reducers when actions are only valid in certain states (return `state` when transition is invalid).

### State design

- **Normalize** nested/relational data when complexity grows (ids + entities map).
- **Keep stored state minimal**—derive filtered lists, totals, flags in **selectors** (`createSelector` from RTK/reselect).
- **Not everything belongs in Redux**—local UI state (forms, modals, accordion open) stays in React unless truly global.

### React integration

- **Hooks API:** `useAppDispatch`, `useAppSelector` (not legacy `connect` for new code).
- **Many small selectors**—multiple `useAppSelector` calls with narrow slices of state beat one huge object that rerenders on any change.
- **Granular subscriptions**—more components reading smaller pieces of state improves performance.
- **TypeScript** for slices, payloads, and `RootState` / `AppDispatch` types.
- **Redux DevTools** enabled in store setup for development.

### Async and side effects

- **RTK Query** for server fetch/cache when that fits (not heavily used in this offline/config-driven app yet).
- **Thunks** for imperative multi-step sync/async that needs `dispatch` / `getState`.
- **Listener middleware** for reactive workflows (action/state → follow-up logic).
- **Move complex logic out of components** into thunks, listeners, or `src/lib/` helpers that reducers/thunks call.

---

## Priority C — Recommended conventions

- Action types: **`domain/eventName`** (e.g. `character/equipmentEquipped`).
- **Flux Standard Actions:** use `payload` (and `meta` / `error` when needed); RTK `createSlice` matches FSA.
- **Action creators** from `createSlice`—don’t hand-write string types for every dispatch.
- **Selectors** named **`selectThing`** (`selectCharacter`, `selectTaskItems`); memoize when derivation is non-trivial.
- **Avoid form state in Redux**—edit locally; dispatch one event when the user commits (queue gather, accept quest, etc.).
- **Plain objects and arrays** in state—not Immutable.js; Immer handles updates.

---

## Realms of Nyssaria specifics

From project conventions (also in tech-stack):

- Domain events in reducers, not setter-style actions.
- Logic in reducers where practical; thunks/listeners for persist, quest→task orchestration, etc.
- **Do not** put amount steppers, modal open state, or per-field form drafts in Redux unless there is a strong global need.
- Persistence: respect shapes validated in `src/lib/persist/`—keep persisted slices serializable.
- One slice concern per file when possible; split large slices only when necessary.

---

## Quick review checklist

```text
- [ ] Reducer is pure (no async/side effects/random in reducer body)
- [ ] Updates via Immer draft in createSlice or immutable returns
- [ ] Action names are domain events with typed payload
- [ ] New state shape owned by reducer, not blind payload passthrough
- [ ] Selectors named select*; narrow useSelector usage
- [ ] Form/ephemeral UI state not duplicated in Redux
- [ ] Heavy rules/math in src/lib/, reducer applies results
```

**UI layer:** [react-code/SKILL.md](../react-code/SKILL.md) (pure render, hooks, when to dispatch).

**Further reading:** [Redux Style Guide](https://redux.js.org/style-guide/), [Redux Toolkit](https://redux-toolkit.js.org/).
