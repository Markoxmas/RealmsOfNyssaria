# 066 — Remaining lib and persist tests

**Commit:** `004c56e` · Tue Nov 10, 2026 · *Complete lib test coverage and persist helpers.*

## What was done

Vitest now mirrors every module under `src/lib/`.

- **`test/lib/currency/`**, **`items/`**, **`map/`**, **`monsters/`**, **`professions/`**, **`quests/`**, **`tasks/`** — parsers, resolvers, and helpers (63 files).
- **`test/lib/persist/`** — `isPersistedState`, load/save, middleware, storage key; `mockWindowLocalStorage` for Node.
- **`test/lib/mainNavItems.test.ts`**, **`test/lib/ui/resolveTooltipPosition.test.ts`** — last uncovered lib modules.
- **`test/helpers/minimalPersistedState.ts`** — fixtures for persist validation tests.

## Outcome

386 automated tests cover all feature slices and all `src/lib` units; persistence round-trips and nav/tooltip helpers are regression-tested.
