# 060 — Inventory slice tests

**Commit:** `f1ed83c` · Mon Nov 2, 2026 · *Add inventory slice tests.*

## What was done

Automated coverage for inventory Redux behavior.

- **`test/features/inventory/inventorySlice.test.ts`** — Adding items (stacking, max-stack overflow, full grid), craft consume/output, battle kill drops, battle loot (gold + items), quest turn-in consume/reward, equip removes from slots, unequip returns gear; inventory selectors.

## Outcome

Inventory stacking, task loot, crafting, quests, and equip/unequip sync with slots and gold are regression-tested via `npm test`.
