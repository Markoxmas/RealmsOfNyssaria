# 040 — Profession page and exp for gathering professions

**Commit:** `1752e62` · Fri Jul 25, 2026 · *Profession page and exp for gathering professions*

## What was done

Professions screen and skill progression for gathering.

- **`professionsSlice`** — Per-profession level/XP; exp on successful gathers.
- **Professions page** — **`ProfessionCard`**, catalog list, locked/unlocked gather rows, exp bars.
- **Config** — Profession level gates on gather items; catalog resolution helpers.
- **Place tasks** — Respects unlocked items by profession level.

## Outcome

Professions page shows skill progress; higher-level nodes unlock as you gather.
