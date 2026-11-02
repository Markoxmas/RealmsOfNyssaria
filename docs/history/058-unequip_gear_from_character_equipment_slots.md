# 058 — Unequip gear from character equipment slots

**Commit:** `b161c88` · Mon Nov 2, 2026 · *Unequip gear from character equipment slots.*

## What was done

Character equip flow can remove worn items back to inventory.

- **`equipmentUnequipped`**, **`unequipItemFromSlot`** — Domain event and thunk; character and inventory reducers stay in sync.
- **`characterSlice`** — Clears slot and recalculates combat stats (HP capped to new max).
- **`inventorySlice`** — Returns one unit of the item to inventory stacks.
- **`EquipItemModal`** — **Unequip** button when the slot is occupied; modal stays open so the list refreshes with the returned item.

## Outcome

From the equip dialog, players can strip a slot without hunting inventory; stats update immediately and the item can be re-selected or left in bags.
