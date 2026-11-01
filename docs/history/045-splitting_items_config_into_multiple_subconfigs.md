# 045 — Splitting items config into multiple subconfigs

**Commit:** `2800c1e` · Mon Jul 28, 2026 · *Splitting items config into multiple subconfigs*

## What was done

Items split by category with merged loader.

- **YAML files** — `items/equipment.yaml`, `profession-items.yaml`, `quest-items.yaml` (monolithic `items.yaml` removed).
- **Parsers** — Separate parse + **`mergeItemsConfig`**; shared base fields; **`assertUniqueItemIds`**.
- **Types** — Item model refactored for gather vs equipment vs quest items.

## Outcome

Large item catalogs easier to edit; same runtime `items` config API via merge.
