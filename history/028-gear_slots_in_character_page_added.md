# 028 — Gear slots in character page added

**Commit:** `8b7a6c3` · Wed Jul 23, 2026 · *Gear slots in character page added*

## What was done

Equipment layout on Character (display only).

- **`CharacterEquipmentCircle`** — Ring of slot placeholders (head, chest, weapon, etc.).
- **`CharacterEquipmentSlot`** — Per-slot UI; slot IDs, labels, empty equipment on character.
- **`characterSlice`** — Equipment object on character state.

## Outcome

Character page shows where gear goes; equipping from inventory came next.
