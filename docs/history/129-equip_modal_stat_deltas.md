# 129 — Equip modal stat deltas and alternate test gear

**Commit:** · · *Slot-local equip comparison on hover tooltips; alternate mage gear for testing.*

## What was done

- **`getEquipmentSlotEquipCompareDeltaByStatId`** — Diffs flat stats and ratings the slot piece contributes (base, gems, enchant) vs currently equipped.
- **Equip modal tooltips** — `equipCompare` on hover shows green/red `(+N)` / `(-N)` on item stat lines; **`+0 Stat (-N)`** rows when a stat would be lost and is not listed on the candidate.
- **Removed** shipped plan `011-equip-modal-stat-deltas.md`.
- **Content** — Alternate mage gear (`ironskin-chest`, `spellweave-chest`, `crystal-blade`, `training-sword`, `swift-treads`, etc.) in starter inventory.
- **`skillsSlice`** — Restored missing `createEmptySkillLoadout` import for loadout clear.
- **Tests** — Tooltip compare, slot delta, and formatting coverage.