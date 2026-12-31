# 138 — Combat death, resurrection queue, and fight time cap

**Commit:** `323b2f3` · Wed Dec 31, 2026 · *Add combat death resurrection segments and per-fight time cap.*

## What was done

- **`game.yaml`** — `combat.resurrectionSeconds` (60) and `combat.maxSingleFightSeconds` (3600).
- **Death** — Fixed kill-count farms split into battle segments; non-cancelable **resurrection** task; continuation segments re-simulated at full HP/resource.
- **Stall safety** — `timeLimitReached` ends a single encounter at the cap with no kill; abandons remaining kills on that farm (no resurrection).
- **UI / persistence** — Resurrection rows, battle death banner and countdown, live HP at 0 while dead; save and queue reschedule support.
- **Docs** — [03-tasks.md](../features/03-tasks.md) updated; removed shipped plan `009`.

## Outcome

Losing a fight no longer fails the whole queued farm: players collect partial loot, wait to resurrect, and continue—or the queue advances if a fight stalls past one hour.