# 063 — Quests and tasks slice tests

**Commit:** `f0ae8ab` · Tue Nov 10, 2026 · *Add quests and tasks slice tests.*

## What was done

Redux queue and quest progress behavior covered in Vitest.

- **`test/features/quests/questsSlice.test.ts`** — Accept, complete, battle kill progress for ongoing quests, selectors.
- **`test/features/tasks/tasksSlice.test.ts`** — `gatherQueued`, `craftQueued`, `battleQueued`, `dungeonQueued`, `bossQueued`, queue timing chain, `completedTaskDismissed`, and extra reducers (`gatherUnitsCompleted`, `craftUnitsCompleted`, `battleKillsCompleted`, `battleLootCollected`).
- **`test/helpers/createTestBattleCharacter.ts`** — Deterministic battle snapshots for task simulations.
- **`test/config/`** — Quest and monster fixture YAML; mocks for quests and monsters loaders.

## Outcome

Quest lifecycle and full task queue scheduling/completion hooks are regression-tested via `npm test` without coupling to live game YAML changes.
