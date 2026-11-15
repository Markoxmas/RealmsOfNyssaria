# 071 — Starter inventory for dev testing

**Commit:** `d9c2d05` · Sun Nov 15, 2026 · *Seed initial inventory with one of each config item for dev.*

## What was done

- **`src/app/starterInventoryEnabled.ts`** — Dev toggle (default `true`) for seeded inventory.
- **`src/lib/inventory/createStarterInventoryState.ts`** — Builds empty or one-of-each-item slots via `addItemsToSlots`.
- **`inventorySlice`** — Uses starter state when the flag is on.
- **Vitest** — `createStarterInventoryState` coverage.

## Outcome

Refreshing the app (with persistence off) gives every config item in inventory for faster equip/craft/quest testing. Set `starterInventoryEnabled` to `false` for a normal empty start.