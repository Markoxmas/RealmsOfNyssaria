# 082 — Cancelable tasks

**Commit:** `0959e70` · Sun Dec 14, 2026 · *Add task cancel with queue shift and rewards summary.*

## What was done

- **Cancel UX** — × on incomplete queue rows, confirm dialog, **Rewards so far** when cancelling a running task.
- **`taskCancelled`**, **`cancelQueuedTask`**, **`flushTaskProgressToNow`** — Flush progress, grant deferred combat loot for finished kills, remove task, **`rescheduleQueueFromIndex`** re-chains tasks and **re-simulates** queued combat.
- **`deferredCombatLootGranted`** — Inventory gold/items on combat cancel without double-removing the task.
- **`rescheduleQueueFromIndex`** — Re-simulates queued combat after cancel (uses `monster.drops`); rewards modal on **TasksPage** so it survives row unmount.
- **Tests** — Reschedule, deferred kill loot, slice cancel/reschedule.
- **`docs/features/02-tasks.md`** (cancel + reschedule). Removed shipped plan **004**.