# 089 — Combat queue reconcile on character change

**Commit:** `41160f2` · Tue Dec 15, 2026 · *Reconcile combat tasks when character battle stats change mid-queue*

## What was done

- **Reconcile pipeline** — `reconcileCombatTasksAfterCharacterChange` re-simulates unfinished **battle / dungeon / boss** tasks when combat-relevant character stats change; preserves **`grantedKills`** and per-kill drops already earned, resumes in-progress fights from **now** (HP scaled to new max HP), and re-chains later queue tasks’ **start/end** times.
- **Reschedule** — `rescheduleQueueFromIndex` uses the same resume/full re-sim paths (no longer skips in-progress combat or resets granted kills).
- **Redux** — `combatQueueListener` runs after equip, worn upgrade, quest EXP, and battle kill EXP: **flush** progress, then **reconcile**; `combatProfileFingerprint` avoids redundant re-sims.
- **Tests** — Reconcile lib coverage for future re-sim and mid-fight granted-kill preservation.

## Outcome

Queue ETAs and battle playback stay aligned with current gear and levels without double-granting kills or loot.