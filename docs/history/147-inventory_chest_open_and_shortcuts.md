# 147 — Inventory chest open and shortcuts

**Commit:** `a2a3500` · Fri Jan 1, 2027 · *Add chest opening and inventory double-click shortcuts.*

## What was done

- **Chest open** — Double-click consumes chests, rolls `chests.yaml` loot, grants gold/items; results modal with **Open 1** / **Open 10** / **Open all** (each batch closes and shows a fresh modal with that batch only).
- **Equipment** — Double-click equips valid gear from the bag (ring slot rules, class/level checks).
- **Redux** — `chestOpened` on inventory slice; achievement listener counts chest item grants.
- **Docs** — `docs/features/06-inventory.md` updated for chest and equip shortcuts.

## Outcome

Players can quick-equip from inventory and open chest stacks with batch loot feedback until the stack is empty.