# 149 — Equipment fusion and stat scaling on Upgrade

**Commit:** · Sat Jan 2, 2027 · *Add Upgrade fuse flow, config-driven fusion stat growth, and dev Crystal Blade stacks.*

## What was done

- **Config** — Optional `fusion` cap on equipment templates; **Crystal Blade** (`fusion: 4`). **`game.yaml`** `equipment.fusionStatIncreasePercent: 10` (linear per fusion level, floored).
- **Runtime** — `fusionLevel` on instances; name suffix **`(level/cap)`**; scaled base attributes, template `stats`, and **rating stats on socketed gems** (ferocity, vampirism, etc.); enchantments and non-rating gem stats unchanged.
- **Upgrade** — **Fuse** tab; consume identical inventory donor → increment fusion level and apply scaled stats in tooltips/combat.
- **Redux** — `equipmentFused`, `fuseUpgradeEquipment`; inventory + worn gear updates.
- **Dev** — `starterFusionTestEnabled`: **5** **Crystal Blade** copies in starter inventory.

## Tests

- Fusion reducers, display name, YAML parse, scaling math, game config `equipment` section.