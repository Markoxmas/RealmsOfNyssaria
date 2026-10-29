# 036 — Equipment shows tooltip on hover

**Commit:** `adeedcd` · Fri Jul 25, 2026 · *Equipment shows tooltip on hover*

## What was done

Hover details for gear across the UI.

- **`ItemHoverTooltip` / `EquipmentTooltip`** — Stats, subtype, restrictions from config.
- **`getEquipmentTooltipContent`** — Builds tooltip data; **`resolveTooltipPosition`** for placement.
- **Wired** — Character slots, equip candidates, inventory cells, loot stacks, battle loot modal.

## Outcome

Inspect equipment stats and requirements without opening the equip modal.
