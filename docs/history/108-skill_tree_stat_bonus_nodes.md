# 108 — Skill tree stat bonus nodes

**Commit:** `7f8c5fb` · Mon Dec 28, 2026 · *Add skill-tree stat bonuses and recalculate combat when talents are spent.*

## What was done

- **`stat-bonus` nodes** — YAML nodes can take multiple ranks. Each rank adds the configured `statBonuses`. The warrior tree has **Critical Power** (`powerUp` icon, 5 ranks): +10% crit rate and +20% crit damage per point.
- **Combat stats** — Spent stat-bonus ranks apply in the same character stat pipeline as equipment. The Character page crit values update as points are spent.
- **Fighting tasks** — Spending any skill-tree point recalculates combat stats and re-simulates unfinished battle tasks, matching equip / unequip / upgrade.

## Outcome

Players can invest up to five points in Critical Power, see crit rate and crit damage rise on the character sheet, and have queued fights update from the new stats.
