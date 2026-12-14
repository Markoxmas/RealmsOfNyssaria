# 083 — Wings items and slot

**Commit:** · Mon Dec 14, 2026 · *Add equippable wings with travel speed bonuses.*

## What was done

- **Wings** as **equipment** (`subtype: wings` in `equipment.yaml`) with optional **`stats`** bonuses (travel speed); **Angel Wings** (+10, common) and **Rapid Angel Wings** (+3600, epic), both using `angelWings` icon and `gemSlots: 0`.
- **Wings equipment slot** on the character screen center circle (clickable equip/unequip flow).
- **`travelSpeed`** character stat (default 10) with **`baseTravelSpeed`**; equipment **`stats`** array parsed and summed into combat/travel recalc.
- Center **wings slot** UI (large square, equip modal tier/stack fixes).