# 086 — Travel-aware task cancellation

**Commit:** `84be18f` · Mon Dec 14, 2026 · *Cancel activities with their travel leg and recalc partial movement.*

## What was done

- **Paired cancel** — Dropping a queued activity also drops its preceding travel to that tile.
- **Partial travel** — Mid-journey cancel uses **floor(elapsed / ms-per-square)** on a Manhattan path; character **map position** updates (lost partial square time).
- **Queue reconcile** — Remaining activities get **rebuilt travel** from current/projected location; combat tasks still **re-simulated** after reschedule.
- **Travel tasks** store **from** tile coords for path math; tests for partial steps and cancel/recalc chain.