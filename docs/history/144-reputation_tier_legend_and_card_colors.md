# 144 — Reputation tier legend and card colors

**Commit:** `4dcb861` · Fri Jan 1, 2027 · *Add reputation tier legend and tier-colored faction cards.*

## What was done

- **Legend** — `ReputationStandingLegend` on the Reputation tab: eight tiers (Hated → Exalted) on a red-to-green bar with shared `reputationLevelLegendStyles`.
- **Faction cards** — Background and border tint match the player’s current tier on the same scale as the legend.
- **Plans** — Removed shipped plan 012 and its README row; feature doc cross-links updated.

## Outcome

Standing is readable at a glance by color on each faction card, with a fixed reference bar at the top of the tab.