# 074 — Equipped gem bonuses apply to character stats

**Commit:** `c7bf531` · Sat Dec 12, 2026 · *Apply socketed gem bonuses to character combat stats on equip.*

## What was done

- **`getEquipmentStatBonuses`** — Sums equipment attributes and all socketed gem bonuses from worn items.
- **`recalculateCharacterCombatStats`** — Applies gem bonuses to ATK/DEF (including flat gem ATK/DEF), secondary stats (crit, attack speed, absorb, bloodsuck), and attributes via existing HP/ATK/DEF formulas; character stores `baseCrit*` / `baseAtkSpeed` / etc. separate from effective values.
- **Level-up** — `applyCharacterExpGain` runs through recalculate so gem bonuses stay correct after leveling.
- **Tests** — Equipment stat bonus and combat recalculation coverage; character feature doc updated.

## Outcome

Equipping gear with gems in config increases the character’s combat stats and battle snapshot immediately. Per-inventory-item socket state is still not modeled separately from the item catalog.