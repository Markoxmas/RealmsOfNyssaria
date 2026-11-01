# 027 — Gear items are dropped from monsters

**Commit:** `29156d6` · Tue Jul 22, 2026 · *Gear items are dropped from monsters*

## What was done

Equipment loot tables on monsters and battle payout.

- **Monsters / items config** — Drop entries for gear pieces.
- **Battle simulation & tasks** — Roll and attach equipment drops (alongside gold).
- **Inventory** — Gear stacks land in slots like other loot.

## Outcome

Killing monsters can yield equippable items, not just gold and materials.
