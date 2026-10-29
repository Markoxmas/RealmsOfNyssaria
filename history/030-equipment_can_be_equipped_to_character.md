# 030 — Equipment can be equipped to character

**Commit:** `d8e98ae` · Thu Jul 24, 2026 · *Equipment can be equipped to character*

## What was done

Move gear from inventory into character slots.

- **`EquipItemModal`** — Pick compatible inventory stack; **`EquipItemCandidateCell`**.
- **Reducers** — `equipItemFromInventory`, `equipmentEquipped`; inventory amount removed on equip.
- **Helpers** — Slot ↔ subtype mapping, list equippable entries.

## Outcome

Click a slot, choose an item, wear it; inventory and equipment stay in sync.
