# 079 — Let Upgrade work on worn equipment

**Commit:** `6ba53b0` · Sun Dec 13, 2026 · *Let Upgrade choose worn gear and refresh character combat stats.*

## What was done

- **Picker** — Upgrade modal lists **worn** pieces (marked **Worn**) ahead of inventory equipment.
- **Location** — Selection is inventory slot or character equipment slot, not inventory-only.
- **Redux** — Gem/enchant insert and extract consume or return materials in inventory; when the target is worn, `characterSlice` mutates that piece and **recalculates combat stats**.

## Outcome

Players can gem and enchant the gear they are wearing; Character stats update as soon as those upgrades land.
