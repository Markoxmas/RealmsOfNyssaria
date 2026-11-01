# 026 — Monsters drop gold now

**Commit:** `e7b34a0` · Tue Jul 22, 2026 · *Monsters drop gold now*

## What was done

Currency from battles and inventory display.

- **Currency config** — `currency.yaml`; gold item asset.
- **`rollGoldDrop`** — Applied in battle simulation; loot on battle tasks.
- **UI** — **`BattleLootModal`**, **`LootStackCell`**, **`InventoryGoldDisplay`**; battle queue shows loot collection flow.

## Outcome

Monster fights can award gold; gold visible on inventory and after battles.
