# 003 — Stochastic task time estimation

**Status:** Planned (not implemented)

## Problem (today)

Some tasks have **non-deterministic** duration:

- **Combat** — damage rolls, crits, dodge, bloodsuck, death before finishing the requested kill count, etc.
- **Collect-until battles** (quest items, drop farming) — fights are bounded by an upper limit, but **how many battles** until the drop goal is met depends on **random drops**.
- **Dungeons / bosses** — same upfront battle simulation model as map fights.

Other tasks are **deterministic**: gather and craft use fixed `duration × amount`.

Today, battle-style work does **not** estimate at queue time. When the player clicks **Start**, `battleQueued` (and dungeon/boss equivalents) runs **`simulateBattleTask`** once with `Math.random()`, materializes the full **event timeline**, and sets **`endsAt` from that simulation**. The queue UI then shows a **single exact completion time** derived from those pre-rolled events.

That design has two gaps relative to what we want:

1. **Player expectation** — Showing one precise ETA for inherently random work is misleading; averages or ranges (and updating estimates as work proceeds) fit the game better.
2. **Reroll exploit (if UX allows it)** — Any flow that **previews** duration from a fresh simulation, or lets the player **cancel and re-queue** before meaningful progress, would let them **re-roll RNG** until they get a favorable time. The map monster form does not preview time today and in-progress tasks are not cancelable, so this exploit is **latent**, not user-visible—but the architecture is fragile if we add preview, cancel, or “estimated time before Start.”

## Direction (target)

### Separate “estimate” from “committed schedule”

- **Before / while queuing:** show an **estimated** duration (e.g. mean, or low–high band), computed from stats and drop rates—not from a single locked simulation roll.
- **After the task is committed:** either:
  - **Option A — Live simulation:** run battles incrementally (real time or tick-based); ETA **updates** from observed fight lengths, drops, and HP; no single pre-baked `endsAt` from one upfront roll, or
  - **Option B — Commit at start:** one simulation/seeds when the task **actually starts** (not on every preview); previews use **deterministic estimators only**; cancel rules prevent rerolling without cost.

Pick one primary model in design; both must avoid “free reroll until ETA looks good.”

### Estimation inputs (to define)

| Task kind | Random factors | Estimator ideas |
| --- | --- | --- |
| Kill N monsters | Damage variance, death, fight length | Monte Carlo or analytic mean/variance from combat formulas; show ~average fights × mean fight duration |
| Collect M quest items | Drop rate per kill, battle length | Expected kills ≈ `M / p` (with ceiling/window); blend with running average once kills/drops are observed |
| Dungeon repeats | Sequence length × per-monster variance | Sum of per-step estimates or sampled runs |

### Progress-aware refinement

- As the task runs, track **observed** metrics: fights completed, time per fight, drops per fight, current HP trajectory.
- Recompute **remaining time** from (goal − progress) and **recent** rates, not only the initial guess.
- UI copy: distinguish **“Estimated”** vs **“Completes at”** when a committed end time still exists (if any).

### Anti-exploit rules (required)

Document and enforce at least one of:

- No duration preview from `Math.random()` without starting the task; previews use **seed-free statistics** only.
- No cancel-and-requeue of the same battle/collect task without penalty (lost progress, cooldown, or sticky seed for that queue slot).
- If using upfront simulation (current style), simulation runs **once** when the task is **irreversibly** queued—not on every UI render or modal open.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| Estimator accuracy vs cost | Closed-form vs small Monte Carlo batches in `lib/` |
| UI surfaces | Map activity, quest “create task”, queue row, battle page |
| Collect-until end condition | Stop when goal met vs fixed `endsAt`; align progress bar with live drops (`collectGoal` + inventory baseline) |
| Persistence | Whether stored tasks keep full event arrays or regenerate from seed + progress index |
| Dungeons / bosses | Same estimation rules as single-monster battles |

## Out of scope for first delivery (this plan)

- Changing combat RNG formulas themselves.
- Full implementation (separate feature/history when built).

## Why change

- Honest UX for **random** content: players see **estimates** and improving forecasts, not fake precision.
- Safer foundation for **quest farming**, **queue planning**, and future **travel** tasks without encouraging **simulation rerolling**.
- Aligns timed queue display with how long work **actually** takes when variance matters.