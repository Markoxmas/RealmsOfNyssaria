# 021 — Basic battle simulation

**Commit:** `c3f2ca7` · Mon Jul 21, 2026 · *Basic battle simulation*

## What was done

Battle tasks visible in UI with live playback screen.

- **`BattlePage`** — Watch current fight; **`CombatantStatus`**, **`getBattleViewState`**.
- **Task queue** — Split **`BattleTaskQueueItem`** vs **`GatherTaskQueueItem`**; unified task item type.
- **Progress** — `getBattleTaskProgress`, queue end times; persisted battle task shape.
- **Form** — Monster form dispatches battle queue actions.

## Outcome

Queue monster kills, see them on Tasks, open Battle to follow the simulation.
