# 090 — Deterministic combat time estimates

**Commit:** · · *Deterministic combat time estimates*

## What was done

- Deterministic combat sim (`lib/battle/`) drives queue **Est.** (mid damage, expected crit/block, `ceil(amount / dropRate)` collect kills); RNG upfront sim still sets real `endsAt`.
- Combat tasks persist `estimateStartedAt` / `estimateTotalMs`, combat fingerprint, and queue UI: per-task elapsed + Est., time bar, header **queue total** (`TaskQueueTotalTime`).
- Est. refreshes only on gear/gem/enchant/quest power changes; kill EXP may re-sim RNG but does not refresh Est.
- Removed shipped plan 003.