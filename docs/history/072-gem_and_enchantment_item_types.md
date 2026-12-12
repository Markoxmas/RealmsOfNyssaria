# 072 — Gem and enchantment item types

**Commit:** `593a9ef` · Mon Nov 16, 2026 · *Add gem and enchantment item types with config and hover tooltips.*

## What was done

- **Config** — `gems.yaml` and `enchantments.yaml` with stat bonus parsing; `CharacterBonusStatId` and parsers under `src/lib/items/`.
- **Types** — `GemItem` and `EnchantmentItem` merged into default items loader; Book of Knowledge item entries and icons (`gem.png`, `enchantement.png`).
- **UI** — Inventory hover tooltips show gem/enchantment stat lines and enchantment valid equipment slots.
- **Tests** — Parser and tooltip coverage; test config loaders include gem/enchant packs; test stores use empty inventory despite dev starter flag.

## Outcome

Gems and enchantments are first-class config items (not socketed or applied to gear yet). They appear in starter inventory and encyclopedia with stat details on hover.