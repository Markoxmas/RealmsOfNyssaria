# 025 — Tasks now add items to inventory

**Commit:** `b9b3dc6` · Tue Jul 22, 2026 · *Tasks now add items to inventory*

## What was done

Gather completions grant loot into slots.

- **`GatherLootSync`** — Syncs completed gather units into inventory while tasks run.
- **`addItemsToSlots`** — Stacking rules, max stack, icon URLs.
- **Assets** — Item PNGs (e.g. palm log, sand ore).
- **Persistence** — Inventory included in saved state validation.

## Outcome

Finishing gather tasks fills the inventory grid with configured items.
