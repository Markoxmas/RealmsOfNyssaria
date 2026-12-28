# 115 — Inventory category filter tabs

**Commit:** `ac9d23a` · Mon Dec 28, 2026 · *Add inventory category filter tabs and remove plan 010.*

## What was done

- **`lib/inventory/`** — `itemMatchesInventoryFilterTab`, `getFilteredInventorySlotEntries`; tabs map `equipment`, `profession`, `consumable`, `upgrade` (gem + enchantment), and `quest`.
- **Inventory page** — Toggleable tab bar above the slot grid; filtered view shows matching **filled** slots only with real indices; pagination and header counts follow the filter; gold row unchanged.
- **Docs** — [05-inventory.md](../features/05-inventory.md), [v1-plans.md](../v1-plans.md); removed shipped plan `010`.

## Outcome

Players can narrow the bag by item category without changing stored slot data.