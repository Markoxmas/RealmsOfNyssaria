# 142 — Reputation tab and faction config

**Commit:** `4c77128` · Fri Jan 1, 2027 · *Add reputation tab with faction standing UI.*

## What was done

- **Config** — `reputations.yaml` with six default factions (pirates, merchants, canopy apes, kingdom, deep mines, mariners); each defines eight WoW-style `levelThresholds`.
- **Lib + Redux** — Parse config, compute standing label and tier progress, `reputation.pointsByReputationId` slice; save/load sanitization when persistence is on.
- **UI** — Third Character tab **Reputation** (`/character?tab=reputation`) with faction cards, standing name, points, and progress bar.
- **Docs** — `docs/features/14-reputation.md`, Character tab updates, architecture index.

## Outcome

Players can browse faction standings on the Character page; totals start at zero until quest/kill grant hooks are added. Reputation gain and loss from gameplay is not wired yet.