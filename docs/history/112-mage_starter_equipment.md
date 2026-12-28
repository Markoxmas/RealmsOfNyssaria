# 112 — Mage starter equipment

**Commit:** `fc818ef` · Mon Dec 28, 2026 · *Align starter inventory equipment with the default mage test character.*

## What was done

- **`equipment.yaml`** — Armor, accessories, and sword items use `classId: mage` with `int` bonuses instead of warrior `str`. Bow stays ranger with `dex`; wings stay class-neutral.
- **Tests** — Equipment and equippable-inventory tests expect mage restrictions for the seeded helmet and related fixtures.
- **`docs/features/05-inventory.md`** — Notes that dev starter inventory gear matches the default mage character.

## Outcome

With starter inventory enabled, a default mage can equip most seeded gear for testing. Ranger bow and neutral wings remain the main exceptions.