# 006 — Class combat resources (MP, rage, energy)

**Status:** Implemented (first slice) — per-class YAML resources, skill `resourceCost` (default 1), battle spend + HUD bars, level-up refill.

Shipped behavior:

- Each class in `classes.yaml` defines `combatResource` (`id`, `name`, `barColor` hex, `baseMax: 100`).
- Max pool scales with the class **primary attribute** (INT → MP, STR → rage, DEX → energy), using the same level growth pattern as HP (`resourceConst` on the character, default 1.05).
- Skills spend resource when they begin (parsed `resourceCost`, default **1**).
- Character and battle HUD show the resource bar **under HP**; EXP bar is **yellow**.
- Level-up refills resource to max, like HP.

## Out of scope (future)

- Regen/decay, rage-on-hit, consumables ([009-combat-consumables-and-death.md](009-combat-consumables-and-death.md)).
- Monster resource pools.