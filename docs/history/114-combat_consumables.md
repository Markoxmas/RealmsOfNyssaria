# 114 — Combat consumables and auto-use

**Commit:** · Mon Dec 28, 2026 · *Add combat consumables, Settings auto-use, and battle simulation integration.*

## What was done

- **`consumables.yaml`** — Six consumables (HP and MP tiers **50 / 500 / 5000**) with `resourceId`, `restoreAmount`, and **`cooldown: 3000`** ms; icons under `public/assets/items/`.
- **Types & loader** — `ConsumableItem`, `parseConsumableItemsConfig`, Book of Knowledge and inventory tooltips; starter inventory **100** of each for dev testing.
- **Skills** — Three **consumable loadout** slots (default Hearty Meal + Mana Flask); equip/unequip from bag; stock badge; persisted with skills slice.
- **Settings** (`/settings`) — HP and class-resource auto-use thresholds **1–100%** (default **20%**); validate on **Save**; persisted `settings` slice.
- **Battle simulation** — Auto-use when below thresholds; lowest slot wins; per-item-id cooldown and queue-time stock snapshot; `consumableUse` events; scheduler fix so consumable steps run alongside skills.
- **Tasks** — Queue snapshots loadout, thresholds, and inventory; **`consumableInventorySynced`** decrements bag as events play out; combat fingerprint/reconcile includes consumable settings.
- **Battle HUD** — `BattleConsumableBar` under skills with stack counts and **3, 2, 1** cooldown overlays.

## Outcome

Players equip food and potions on Skills, set when to auto-use on Settings, and see consumables fire in queued fights with cooldown UI and inventory drain. Plan **009** is narrowed to **death / resurrection** only.