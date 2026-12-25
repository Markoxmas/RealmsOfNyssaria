# 095 — Shop buying, stack amounts, and starter gold

**Commit:** `3c1db6c` · Fri Dec 25, 2026 · *Add shop buying, stack amounts, gold icons, and starter gold.*

## What was done

- **`shops.yaml`** — Each slot offer is `[itemId, probability, goldCost, amount]`. Stackable Palm Forest goods can sell several units; unstackable gear uses amount 1.
- **Shop view** — Gold cost is shown under each unsold slot with the gold marker (white if affordable, red if not). Stackable amounts above 1 show on the slot. The player selects a slot, then clicks **Buy**.
- **Purchase** — Buying spends gold, adds the offered amount to inventory, and marks the slot sold until the next refresh.
- **Starter gold** — A new game starts with 10000 gold so shop purchases can be tried immediately.

## Outcome

Palm Forest’s merchant sells rolled stock for configured gold prices. A bought slot stays sold until the shop refreshes. A fresh start includes 10000 gold.
