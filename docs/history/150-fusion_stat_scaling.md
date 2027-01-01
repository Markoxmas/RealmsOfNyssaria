# 150 — Fusion stat scaling from game config

**Commit:** · *Scale fused equipment base stats by `fusionStatIncreasePercent` per fusion level.*

## What was done

- **`game.yaml`** — `equipment.fusionStatIncreasePercent: 10` (linear % per fusion level on template base stats; `Math.floor`).
- **`lib/upgrade/scaleEquipmentStatForFusionLevel.ts`** — Shared scaling for primaries and `stats` bonuses on equipment instances.
- **Combat + tooltips** — Fused base stats plus **rating stats on socketed gems** (ferocity, vampirism, etc.); non-rating gem stats and enchantments unchanged.
- **Dev starter** — **5** **Crystal Blade** stacks when `starterFusionTestEnabled` (keeper + four donors).

## Tests

- Fusion scaling math, game config parse for `equipment` section.