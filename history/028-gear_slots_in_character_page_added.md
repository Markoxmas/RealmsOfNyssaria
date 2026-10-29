# 028 — Gear slots in character page added

**Commit:** Wed Jul 23, 2026 · *Gear slots in character page added*

## What was done

Equipment layout on Character (display only).

- **`CharacterEquipmentCircle`** — Ring of slot placeholders (head, chest, weapon, etc.).
- **`CharacterEquipmentSlot`** — Per-slot UI; slot IDs, labels, empty equipment on character.
- **`characterSlice`** — Equipment object on character state.

## Outcome

Character page shows where gear goes; equipping from inventory came next.
