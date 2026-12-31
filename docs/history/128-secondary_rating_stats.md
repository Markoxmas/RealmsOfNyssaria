# 128 — Secondary ratings on gear and game.yaml conversion

**Commit:** `53bcc30` · · *Gear grants Haste/Precision/etc.; game.yaml ratingPerPercent maps to combat fractions with code caps.*

## What was done

- **`game.yaml`** — `character.ratingPerPercent` defines how many rating points equal +1% (Haste → attack speed, Precision → crit rate, Ferocity → crit damage, Fortitude → block, Vampirism → bloodsuck, Resistance → absorb).
- **Gear** — Gems and enchantments use integer ratings instead of raw `critRate` / `atkSpeed` fractions; tooltips show rating names (e.g. `+55 Ferocity`).
- **Recalc** — `getEquipmentStatContributions` sums ratings; `convertCharacterRatingTotalsToCombatFractions` applies config; hard caps: attack speed and crit **100%**, block and absorb **80%**; skill trees still add direct combat fractions.
- **UI** — Character percent stats (crit, block, absorb, bloodsuck) show two decimal places.
- **Docs** — Removed shipped plan 005; updated feature/architecture/v1 plan cross-links.
- **Tests** — Parser, conversion, recalc, tooltip, and format coverage.