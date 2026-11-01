# 041 — Added smithing profession that crafts items

**Commit:** `533fb2f` · Fri Jul 25, 2026 · *Added smithing profession that crafts items*

## What was done

Crafting profession, recipes, and craft task queue.

- **Config** — `crafting.yaml`, smithing in professions; profession **kind** (gather vs craft).
- **Craft UI** — Recipe cards, ingredient quadrants, stack cells; craft from profession card.
- **Tasks** — `buildCraftTasks`, **`CraftTaskQueueItem`**, **`CraftLootSync`**; consumes inventory inputs, outputs products.
- **`queueCraftFromInventory`** — Validates materials and queues timed crafts.

## Outcome

Smithing (and the craft pipeline) works end-to-end like gather/battle tasks, with persistence.
