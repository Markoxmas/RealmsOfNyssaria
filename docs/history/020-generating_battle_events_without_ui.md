# 020 — Generating battle events without UI

**Commit:** `01c85f4` · Mon Jul 21, 2026 · *Generating battle events without UI*

## What was done

Headless battle engine and task queuing logic.

- **`simulateBattle` / `simulateBattleTask`** — Turn-based fight loop; events, outcomes, caps.
- **Damage helper** — `calculateAttackDamage`; **`nextBattleEvent`** pipeline.
- **`tasksSlice`** — Battle tasks queued like gathers; persistence hooks extended.
- **Types** — Battle combatants, events, results, task simulation payloads.

## Outcome

Fights resolve to event timelines in code; no battle viewer yet.
