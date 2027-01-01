# 146 — Chest items and loot tables

**Commit:** `4e50123` · Fri Jan 1, 2027 · *Add chest items with weighted loot tables in config.*

## What was done

- **`type: chest`** — New item kind in `items/chest-items.yaml` (three starter chests) with dedicated **`loot-chest`** icon asset.
- **`chests.yaml`** — Per-chest `rolls`: each group is one weighted pick for gold or item stacks; loaders validate ids against items and currency.
- **`lib/chests/`** — Parse helpers and `rollChestLoot` for future open flow (not wired in UI yet).
- **Inventory** — Chests appear on the Quest tab filter; dev starter inventory seeds **5** of each chest.
- **Tests & docs** — Vitest fixtures/mocks for chest config; architecture and inventory feature docs updated.

## Outcome

Designers can define openable chest items and multi-roll loot in YAML; players see chest stacks in inventory with the new icon. Opening chests is still to come.