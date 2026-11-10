---
name: write-tests
description: >-
  Write Vitest tests for Realms of Nyssaria: mirror src/ under test/, match
  source file names, order tests top-to-bottom like the implementation, clear
  describe/it text, cover relevant scenarios. Use when adding or updating tests
  for Redux slices, src/lib/, or other modules.
---

# Write tests

How to add and organize automated tests in this repo. **Runner:** [Vitest](https://vitest.dev/) (add via [docs/tech-stack.md](../../../docs/tech-stack.md) **≥7 day** npm policy if not installed yet).

**Related skills:** [redux-code](../redux-code/SKILL.md) (slice/reducer behavior), [implement-feature](../implement-feature/SKILL.md) (run `npm test` + lint + build after changes). Index: [AGENTS.md](../../../AGENTS.md).

---

## File layout

All tests live under **`test/`** at the repo root. **Replicate `src/` structure** — same folder names and nesting, not colocated next to source files.

| Source | Test file |
| --- | --- |
| `src/features/inventory/inventorySlice.ts` | `test/features/inventory/inventorySlice.test.ts` |
| `src/lib/battle/simulateBattle.ts` | `test/lib/battle/simulateBattle.test.ts` |
| `src/app/store.ts` | `test/app/store.test.ts` |

**Naming:** identical base name as the file under test, plus **`.test.ts`** (or **`.test.tsx`** only if the source is `.tsx` and you test JSX).

Imports in tests use the same **`@/`** alias as production code (`@/features/...`, `@/lib/...`).

---

## Readability — `describe` and `it`

Someone should understand coverage by **skimming titles only** — no need to read assertions first.

| Layer | Pattern |
| --- | --- |
| Top | `describe('<moduleOrExportName>', …)` matching the **file** or primary export under test |
| Nested (optional) | `describe('<functionOrReducerCase>', …)` when one file has several exports |
| Cases | `it('<does X when Y>')` — behavior + condition in plain language |

**Do:**

- `it('returns empty slots when inventory has no matching item')`
- `it('rejects equip when character level is below item requirement')`

**Avoid:**

- `it('works')`, `it('test 1')`, `it('handles edge case')` without saying which edge case
- Titles that only name the function (`it('addItemsToSlots')`) with no behavior

Use **`describe` for grouping**; put **`it` on the scenario** you are proving.

---

## Order — mirror the source file top to bottom

Test **order in the file must follow the order of code in the implementation file**, not alphabetical order and not “when the test was written.”

1. Open the source file (e.g. slice, helper module).
2. Walk **top → bottom**: first exported function / reducer block / helper → its tests first; second export → its tests next; and so on.
3. When you add **another test** for an export that already has tests, insert the new `it` **immediately after** the existing tests for **that same export**, still **before** tests for the next export below it in the source.

**Example:** Source order: `createInitialState`, `reducer`, `selectItems`. Test file order:

1. All tests for `createInitialState`
2. All tests for `reducer` (group by action or case, still in an order that matches how cases appear in the slice file if possible)
3. All tests for `selectItems`

If the second function gets a second `it`, it becomes the **third** test in the file (after that function’s first test, before the third function’s tests) — not appended at the end of the file.

For **Redux slices**, follow the **order of `reducers` / `extraReducers` / exported helpers** as they appear in the slice source. Match [redux-code](../redux-code/SKILL.md) patterns when calling `reducer(state, action)`.

---

## What to cover

Aim for **all relevant scenarios** for the unit under test — not a single happy path only.

| Kind | Include |
| --- | --- |
| Happy path | Expected outcome for valid input / valid action |
| Guards | Invalid action, wrong state, missing ids, zero amounts |
| Boundaries | Empty collections, max stack, level 1 vs max, first/last index |
| Regression | When fixing a bug, add an `it` that would have failed before the fix |

Skip tests that duplicate the type system with no behavioral claim (e.g. asserting TypeScript types). Skip testing framework internals.

**Redux slices:** test **`reducer(state, action)`** with explicit `state` and actions; use **`configureStore`** only when multiple slices or middleware matter. Prefer small preloaded state objects over copying the entire app state.

**`src/lib/`:** pure functions; inject deterministic **`nextRandom`** / fixed timestamps where the API allows (see battle code).

**UI:** only when requested or when logic cannot be covered via lib/slice; use `@testing-library/react` if added to the project.

---

## Structure template

```typescript
import { describe, it, expect } from 'vitest'
import { reducer, someHelper } from '@/features/example/exampleSlice'

describe('someHelper', () => {
  it('returns default value when input is undefined', () => {
    // ...
  })
})

describe('reducer', () => {
  describe('domain/eventName', () => {
    it('updates field X when payload is valid', () => {
      // ...
    })

    it('leaves state unchanged when payload id is unknown', () => {
      // ...
    })
  })
})
```

Keep **Arrange – Act – Assert** inside each `it`. One logical behavior per `it`; multiple `expect` calls are fine when they assert one outcome.

---

## Workflow

1. Read the **source file** once for export order and branches.
2. Create or extend **`test/.../<sameName>.test.ts`**.
3. Add or reorder tests so **order matches source** (refactor test file when source order changes).
4. Run **`npm test`**, then **`npm run lint`** and **`npm run build`** ([implement-feature](../implement-feature/SKILL.md)).

When adding Vitest for the first time: `test` block in [vite.config.ts](../../../vite.config.ts), [tsconfig.vitest.json](../../../tsconfig.vitest.json) (referenced from root `tsconfig.json`), `"test": "vitest run"`, `"test:watch": "vitest"`, include `test/**/*.test.ts`.

## Test config (fixtures)

Vitest loads **`test/config/yaml/`** (not `src/config/default/yaml/`) via [test/config/registerMockConfig.ts](../../../test/config/registerMockConfig.ts) and [test/setup.ts](../../../test/setup.ts). Add or adjust item, craft, and profession ids there when tests need config data. See [test/config/README.md](../../../test/config/README.md).

---

## Do not

- Put tests under `src/` or colocate `*.test.ts` next to modules (use **`test/`** mirror only).
- Rename test files differently from the source basename (no `inventory.spec.ts` if source is `inventorySlice.ts` — use `inventorySlice.test.ts`).
- Append new tests at the bottom of the file when they belong to an export defined **earlier** in the source.
- Commit unless the user asked ([AGENTS.md](../../../AGENTS.md) default).

---

## Quick checklist

```text
- [ ] test/<mirror-of-src-path>/<fileName>.test.ts
- [ ] describe/it titles explain behavior without reading code
- [ ] Test blocks ordered top-to-bottom like the source file
- [ ] Happy path + relevant guards/boundaries
- [ ] npm test + lint + build pass
```
