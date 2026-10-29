# 047 — Some folder restructuring

**Commit:** `d20a17d` · Mon Jul 28, 2026 · *Some folder restructuring*

## What was done

Follow-up moves after config split (behavior unchanged).

- **Crafting** — Lib/types under **`professions/`** (was `crafting/`); craft components live in `components/professions/`.
- **Loot display** — `expandLootItemsForDisplay` under **`lib/items/`**.
- **Loader paths** — Minor fixes in crafting loader imports.

## Outcome

Crafting code colocated with other profession logic; fewer top-level lib folders.
