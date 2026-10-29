# 043 — Four types of quests logic

**Commit:** `b7ad15d` · Sun Jul 27, 2026 · *Four types of quests logic*

## What was done

Full quest loop: accept, track, complete, reward.

- **Assignment types** — **kill**, **gather**, **craft**, **collect** (quest items from drops).
- **`questsSlice`** — Status per quest; accept/complete actions; persisted state.
- **`createTaskFromQuestAssignment`** — Spawns battle/gather/craft tasks tied to quest goals.
- **Progress** — Assignment progress helpers; battle kill drops split for collect goals; quest page actions.
- **Integration** — Inventory quest items, battle sync, task slice hooks for quest-driven jobs.

## Outcome

Quests drive the action queue and complete when all assignment types are satisfied.
