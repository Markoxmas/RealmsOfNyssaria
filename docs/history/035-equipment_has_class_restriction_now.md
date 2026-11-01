# 035 — Equipment has class restriction now

**Commit:** `8a9204e` · Fri Jul 25, 2026 · *Equipment has class restriction now*

## What was done

Class-gated equipping.

- **Items** — Optional `classes` (or equivalent) on gear in YAML.
- **`canEquipItemForClass`** — Filter in equip modal and equippable inventory list.
- **Equip flow** — Rejects wrong-class items when equipping.

## Outcome

Warrior/mage/ranger gear only shows and equips for matching character class.
