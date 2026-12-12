# 075 — Equipment enchantment property

**Commit:** `4928ebc` · Sat Dec 12, 2026 · *Add equipment enchantment id, tooltip lines, and combat stat bonuses.*

## What was done

- **Schema** — Optional `enchantment` string on equipment items (one enchantment item id per piece); YAML parser and sample gear (Bulwark Rune / Savage Edge on several defaults).
- **Tooltips** — Enchantment stat lines below class/level requirements in amber on equipment hover.
- **Combat** — `getEquipmentStatBonuses` applies enchantment bonuses when gear is equipped; tests for parser, tooltip, bonuses, and recalculation.

## Outcome

Pre-enchanted gear in config shows enchant stats on tooltips and affects character stats when equipped. Applying or changing enchantments in play is not implemented yet.