# 037 — Added level restriction to items

**Commit:** `3c4ab19` · Fri Jul 25, 2026 · *Added level restriction to items*

## What was done

Minimum level to equip gear.

- **Items config** — Optional level requirement on equipment.
- **`canEquipItemForLevel`** — Blocks equip and filters equippable list.
- **Tooltips** — Show level req; context includes character level for styling.

## Outcome

High-tier gear stays locked until the character reaches the required level.
