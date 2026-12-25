# 093 — Document random map shops plan

**Commit:** `513ed49` · Fri Dec 25, 2026 · *Document random map shops plan.*

## What was done

- **`docs/plans/006-random-map-shops.md`** — Spec for merchants on map places: `shops.yaml` (name, slot grid, refresh cadence, per-slot item probabilities), shop id on map parts, bought-once slots, and persisted last-refresh date.
- **`docs/plans/README.md`** — Index row for plan 006.
- **`docs/v1-plans.md`** — Shops moved from “later / not v1” to the planned map-shop model, with a pointer to the spec.

## Outcome

Shop behavior is documented for later step-by-step implementation; no config, state, or UI was added.
