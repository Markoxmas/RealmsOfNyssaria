# 135 — Items obtained achievements and reputation plan

**Commit:** `ae139a0` · Thu Dec 31, 2026 · *Add items-obtained achievements with tabs and reputation plan.*

## What was done

- **Items obtained criteria** — `itemsObtained` in `achievements.yaml` (`itemId`, `target`); sample palm log, monkey token, and sand ore tiers.
- **Lifetime stats** — `itemObtainCountsByItemId` in achievements state (not reduced by selling or consuming); persistence updated.
- **Inventory listener** — `achievementInventoryListener` maps gather, craft, loot, quests, shops, and `inventoryItemsAdded` into `achievementItemsObtained` for progress and unlock toasts.
- **UI** — **Monsters** / **Items** tabs on the Achievements page; hide-completed and overall bar unchanged.
- **Reputation** — Shipped later ([144-reputation_tier_legend_and_card_colors.md](144-reputation_tier_legend_and_card_colors.md)); plan file removed when implemented.

## Outcome

Players earn separate achievement progress for obtaining items over a lifetime while monster-kill achievements stay on their own tab; reputations are documented as a follow-up, not implemented yet.