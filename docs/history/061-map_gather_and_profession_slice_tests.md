# 061 — Map, gather inventory, and profession slice tests

**Commit:** `f822fa3` · Tue Nov 10, 2026 · *Add map, gather, and profession slice tests.*

## What was done

Extended Vitest coverage for map position, gather loot, and profession XP.

- **`test/features/map/mapSlice.test.ts`** — `partEntered` sets row/col; map selectors.
- **`test/features/inventory/inventorySlice.test.ts`** — `gatherUnitsCompleted` places gathered items into slots.
- **`test/features/professions/professionsSlice.test.ts`** — woodcutting XP from gather units; smithing XP from craft units; profession selectors.

## Outcome

Map navigation state, gather-to-inventory, and profession leveling hooks on task completion are regression-tested via `npm test`.
