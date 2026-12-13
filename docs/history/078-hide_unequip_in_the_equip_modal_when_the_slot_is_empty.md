# 078 — Hide Unequip in the equip modal when the slot is empty

**Commit:** `aec3528` · Sun Dec 13, 2026 · *Hide Unequip in the equip modal when the slot is empty.*

## What was done

- **`EquipItemModal`** — **Unequip** is shown only when the selected equipment slot already has an item; empty slots no longer show a disabled Unequip button.

## Outcome

Opening an empty gear slot still lets you pick inventory gear and Equip; Unequip appears after something is worn in that slot.
