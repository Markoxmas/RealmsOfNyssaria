# 081 — Task completion rewards modals

**Commit:** `711e551` · Sun Dec 14, 2026 · *Show gather/craft completion rewards and collect-all on Tasks.*

## What was done

- **`TaskCompletionRewardsModal`** — Shared rewards UI (items and gold) used by gather, craft, and battle loot.
- **Gather / craft queue rows** — Finished tasks open a summary modal; **Collect** dismisses the row (loot already synced during the run).
- **`CollectAllCompletedTasksButton`** on Tasks — Merges rewards from every completed task; claims combat loot and dismisses profession tasks in one action.
- **`src/lib/tasks/`** — Reward summaries, merge helpers, `isTaskComplete`, **`collectCompletedTask`** thunk.
- **Tests** — Merge/summary helpers and thunk smoke test.
- **`docs/features/02-tasks.md`** — Player-facing behavior.