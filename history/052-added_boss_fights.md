# 052 — Added boss fights

**Commit:** `eed7cfa` · Thu Jul 31, 2026 · *Added boss fights*

## What was done

Boss monsters with respawn tracking.

- **Boss flag** — Boss entries in monsters config; resolve boss at map places.
- **`bossesSlice`** — Defeat timestamps / respawn state; persisted with full migrate validation.
- **Tasks** — **`BossTaskForm`**, **`BossTaskQueueItem`**; boss-specific battle task type and progress.
- **Battle** — Live combat state and Battle page handle boss tasks; **`bossDefeated`** updates respawn timer.

## Outcome

Boss encounters at map locations, with cooldown after defeat and queue/battle flow like other fights.
