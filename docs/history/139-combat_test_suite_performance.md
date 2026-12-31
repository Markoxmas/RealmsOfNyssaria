# 139 — Combat test suite performance

**Commit:** `5646283` · Thu Jan 1, 2027 · *Speed up combat reconcile tests and silence battle logs in Vitest.*

## What was done

- **`reconcileCombatTasksAfterCharacterChange` tests** — Re-enabled the suite; reduced farm `amount` to 2 kills; pass `skipCombatEstimateRefresh` so reconcile tests do not run an extra estimate simulation pass.
- **`logBattlePlanToConsole`** — No-op when `import.meta.env.MODE === 'test'` so Vitest does not print full battle timelines to stdout.
- **Plans** — Removed shipped plan 010 and its README index row.

## Outcome

The reconcile-after-gear-change tests run in the full suite again without multi-minute stalls; local `npm test` stays in the ~12s range on typical hardware.