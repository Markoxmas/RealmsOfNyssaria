# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [003](003-map-travel-terrain-and-pathfinding.md) | Map travel terrain & pathfinding | Roads/blocked terrain in YAML, per-tile movement cost, shortest-time paths; room for future mounts (fly/swim/walk) |
| [005](005-full-save-persistence.md) | Full save persistence | Persist character (incl. mapLocation + gear), inventory (gold + runtime items), professions; validation/migration; keep upgrade/mapBuilder ephemeral |
| [006](006-class-combat-resources.md) | Class combat resources | **Shipped (slice):** MP/rage/energy per class, skill costs, HUD; regen/consumables still open |
| [008](008-goal-based-queue-tasks.md) | Goal-based queue tasks | Stop when (items, level, gold, shop buy) instead of only fixed kill/gather counts; UX surfaces TBD |
| [009](009-combat-consumables-and-death.md) | Combat consumables & death | Food / resource / buff potion battle slots, auto-use thresholds, resurrection — **after** plan 006 slice |
| [010](010-inventory-categories-and-tabs.md) | Inventory categories & tabs | Tab filters (equipment, materials, upgrade, quest, consumables) over existing slots |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.