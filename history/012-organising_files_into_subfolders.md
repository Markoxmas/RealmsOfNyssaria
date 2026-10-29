# 012 — Organising files into subfolders

**Commit:** `b631d42` · Mon Jul 21, 2026 · *Organising files into subfolders*

## What was done

Refactor-only: grouped code by domain (no behavior change).

- **`components/`** → `map/`, `professions/`, `tasks/` (plus existing shell/nav at top level).
- **`pages/`** → `map/`, `professions/`, `tasks/`; router imports updated.
- **`lib/` & `types/`** → `map/`, `professions/` subfolders; collectables config type under `types/professions/`.

## Outcome

Easier to find map vs profession vs task code as features grow.
