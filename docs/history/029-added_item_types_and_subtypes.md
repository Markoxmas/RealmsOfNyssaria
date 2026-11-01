# 029 — Added item types and subtypes

**Commit:** `ae88681` · Wed Jul 23, 2026 · *Added item types and subtypes*

## What was done

Richer item model for equipment vs materials.

- **Types** — `itemType`, **`equipmentItemSubtype`** (weapon, ring, cloak, etc.).
- **Config & parser** — Items YAML expanded with gear entries and icons.
- **Monsters** — Drops reference typed equipment.
- **Professions** — Gather refs aligned with unified item types.

## Outcome

Items distinguish stackable mats from slot-specific gear subtypes.
