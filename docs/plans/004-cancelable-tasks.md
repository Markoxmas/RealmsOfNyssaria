# 004 — Cancelable tasks

**Status:** Planned (not implemented)

## Problem (today)

- Players can only **remove completed** queue entries (`completedTaskDismissed`). There is **no cancel** for in-progress gather, craft, battle, dungeon, or boss tasks.
- **v1** intent and future plans (travel, stochastic ETAs) assume the queue is something players can **reshape**—cancel should be a first-class action with **clear rules per task kind**.
- Cancel semantics are **not** uniform: mid-fight battle, partial gather, and (later) mid-travel all need explicit design so loot, character state, and **map position** stay consistent.

## Direction (target)

Add **Cancel** on active queue items. On cancel, apply the rules for that **task kind** below, then remove the task from the queue (or mark it cancelled—**to be decided** for persistence/analytics).

Cancellation must **not** contradict [003 — Stochastic task time estimation](003-stochastic-task-time-estimation.md): cancel is allowed, but **re-queuing the same goal** must not become a free way to reroll combat RNG or preview ETAs unless we add explicit anti-exploit rules there.

### Gather / craft (profession-style)

- **Straightforward:** stop at the current progress point.
- **Progress already earned stays earned** (units gathered/crafted up to `now` via existing progress sync patterns).
- **No** extra penalty beyond losing remaining queued work on that task; partial units are already in inventory or reflected in `grantedKills`-style counters where applicable.
- Queue cursor: next task starts from **now** (or current queue end after removing this task’s **remaining** time—**to be decided** so the queue does not leave a dead gap).

### Battle / dungeon / boss (combat)

- **Time spent is sunk:** cancel mid-task does not refund the elapsed fight time; that is acceptable.
- **Keep all rewards earned up to the cancel moment:**
  - Experience / quest kill credit for **completed** kills (aligned with how `grantedKills` and live drop sync work today).
  - Loot (gold, items, quest collect progress) for kills **already processed**, not for unfinished fights.
- **Character HP/shield** at cancel = state implied by battle events **up to** cancel time (same as if the task had “stopped early” at `nowMs`).
- **Partial fight:** if cancel lands **during** a single monster encounter, treat as **no kill** for that encounter (wasted effort on that pull only), unless we later define a “phase” rule—**default: no partial-kill credit**.
- **Pre-simulated timeline:** today fights are **fully simulated at queue time** with fixed `events` and `endsAt`. Cancel may require moving toward **progress indexed by time** (or truncating events at `nowMs`) so “loot so far” matches what the player actually waited through. Coordinate with [003](003-stochastic-task-time-estimation.md) if simulation model changes.
- **Collect-until goals:** cancel keeps inventory/quest progress from drops **already granted**; the task does not need to reach the original collect target.

### Travel (future — depends on [002](002-map-travel-between-locations.md))

- When the player cancels **during travel**:
  - **Position:** character ends at **where they would be along the path at cancel time** (interpolated by elapsed travel time and path), **not** at origin or destination by default.
  - Persist that position (place id / tile / graph node) in character or map state so the next action and any new travel task start from **here**.
- **Edge cases to decide:**
  - Cancel on the **last segment** of a path—snap to destination vs partial tile?
  - Cancel then immediately queue the **same destination**—new travel task from **current** position (no teleport).
  - Relationship to a **follow-up activity** already queued after travel: cancel travel only vs cancel whole “travel + activity” chain.

### Boss / respawn tasks

- Same combat cancel rules for the **current** attempt.
- Whether cancel **resets respawn cooldown** or leaves boss queue rules unchanged—**to be decided**.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| UX | Cancel button placement; confirm dialog for long tasks; disabled while offline catch-up runs? |
| Queue reordering | Removing a task: compress `startedAt`/`endsAt` of following tasks or only free “remaining” slice |
| Idempotency | Double-click cancel; cancel vs dismiss for completed tasks |
| Persistence | Cancelled mid-battle: store truncated task vs finalize grants in one action |
| Travel + map | Shared “character location” model from plan 002 |
| Quest tasks | Auto-generated battle/collect from quests use same cancel rules as manual queue |

## Related plans

- [002 — Map travel between locations](002-map-travel-between-locations.md) — where you are after cancel mid-travel.
- [003 — Stochastic task time estimation](003-stochastic-task-time-estimation.md) — cancel + requeue vs reroll prevention.

## Out of scope for first delivery (this plan)

- Implementing cancel in Redux/UI.
- Refunding resources or “undo” beyond earned partial progress.

## Related delivery (not cancel)

- **Completion rewards modals** for gather/craft and **Collect all rewards** on the Tasks page (mirrors battle loot UX; items already sync during the run).

## Why change

- Players need control over the queue without waiting for artificial **endsAt** on long or unfavorable tasks.
- Explicit per-kind rules avoid bugs (double loot, wrong HP, teleporting on travel cancel) and set expectations: **battle time can be lost**, **loot and progress up to now are kept**, **profession tasks simply stop**, **travel leaves you on the path**.