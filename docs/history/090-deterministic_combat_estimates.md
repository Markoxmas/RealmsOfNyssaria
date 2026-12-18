# 090 — Deterministic combat queue estimates

**Commit:** `3140c23` · Tue Dec 15, 2026 · *Add deterministic combat queue estimates and remove plan 003.*

## What was done

- Deterministic combat sim (`lib/battle/`) drives queue **Est.** (mid damage, expected crit/block, `ceil(amount / dropRate)` collect kills); RNG upfront sim still sets real `endsAt`.
- Combat tasks persist `estimateStartedAt` / `estimateTotalMs`, combat fingerprint, and queue UI: per-task elapsed + Est., time bar, header **queue total** (`TaskQueueTotalTime`).
- Est. refreshes only on gear/gem/enchant/quest power changes; kill EXP may re-sim RNG but does not refresh Est.
- Removed shipped plan 003.

## Outcome

Combat queue rows show elapsed time plus a stable **Est.** total; changing gear or quest stats resets the estimate timer while kill-chain level-ups do not.