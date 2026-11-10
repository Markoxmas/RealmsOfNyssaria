# 065 — Lib unit tests (battle, character, inventory, dungeons)

**Commit:** `f5a4d48` · Tue Nov 10, 2026 · *Add Vitest coverage for lib modules.*

## What was done

Mirrored unit tests under `test/lib/` for pure game logic (no React).

- **`test/lib/dungeons/`** — `getDungeonTotalFights`, `getDungeonFightAtIndex`, `resolveDungeons`, `parseDungeonsConfig`.
- **`test/lib/inventory/`** — slot add/remove/count, `getItemMaxStack`, constants, `itemIconUrl`.
- **`test/lib/battle/`** — damage rolls, battle simulators, view-state helpers, drop aggregation (25 files).
- **`test/lib/character/`** — stats, leveling, equip guards, labels, equipment helpers (37 files).
- **`test/helpers/minimalBattleTask.ts`** — minimal battle task fixtures for view-state tests.

## Outcome

Core combat, character stat, inventory slot, and dungeon config logic are regression-tested via `npm test` using existing Vitest config fixtures.
