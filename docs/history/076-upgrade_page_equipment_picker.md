# 076 — Upgrade page equipment picker

**Commit:** `e489fe0` · Sat Dec 12, 2026 · *Add Upgrade screen with equipment picker, gemming, and enchanting.*

## What was done

- **Nav & route** — **Upgrade** between Inventory and Professions (`/upgrade`).
- **Equipment picker** — Centered square (+ when empty); modal to choose inventory equipment (Cancel / Choose).
- **Details** — Gem socket lines and enchantment status under the chosen piece.
- **Tabs** — **Gems** / **Enchantments** with filtered inventory grids; **Insert** / **Enchant** consume materials and update the piece.
- **Instance state** — `equipmentCustomization` on inventory and worn slots; combat stats and equip/unequip preserve sockets and enchantments.
- **Docs** — `docs/features/05-upgrade.md`; feature doc renumber for menu order.