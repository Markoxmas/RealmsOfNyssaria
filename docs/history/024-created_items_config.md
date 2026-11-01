# 024 — Created items config

**Commit:** `d846be4` · Tue Jul 22, 2026 · *Created items config*

## What was done

Unified item definitions replace separate collectables config.

- **`items.yaml` + parser** — Single catalog for gather materials and future gear.
- **Removed** — `collectables.yaml` / collectables-specific types and parsers.
- **Professions** — Gather activities reference items via **`professionGatherGroup`** / **`resolveProfessionGatherGroups`**.
- **UI rename** — `GatherItemAmountRow` (was collectable row).

## Outcome

One config source for all items; professions point at item IDs.
