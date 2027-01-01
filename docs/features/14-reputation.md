# Reputation

Route: **Character** page → **Reputation** tab (`/character?tab=reputation`).

## Overview

- Factions and groups are defined in `reputations.yaml` (id, name, description, **levelThresholds**).
- Each reputation uses **eight** WoW-style standing labels: Hated, Hostile, Unfriendly, Neutral, Friendly, Honored, Revered, Exalted. `levelThresholds` lists the **minimum points** required for each label (strictly increasing; negative values allow hostile standing).
- Redux stores **current points per reputation id** (`reputation.pointsByReputationId`). When persistence is enabled, totals round-trip in the save snapshot.
- **Grants (sample content)** — YAML declares standing changes; Redux applies them on domain events:
  - **Monster kills** — `reputationOnKill` on `monsters.yaml` (× kill count). **Monkey**: +600 Palm Beach Pirates and −600 Canopy Sanctuary per kill (**5 kills** crosses from Neutral to **Friendly** with pirates and **Unfriendly** with the canopy).
  - **Gathering** — `reputationOnGather` on gatherable profession items (× units finished). **Palm log**: +600 Strand Merchants per log (**5 logs** → Friendly).
  - **Crafting** — `reputationOnCraft` on `crafting.yaml` recipes (× crafts finished). **Sand bar** (smithing): +600 Deep Mine Consortium per bar (**5 crafts** → Friendly).
  - **Quest turn-in** — `reputationRewards` on `quests.yaml`. **Pirate Trouble**: +2400 Kingdom of Kings, −1200 Palm Beach Pirates.

## Reputation tab UI

- User sees one card per configured faction: **name**, **description**, current **standing label**, total **reputation points**, and a **progress bar** toward the next tier (full bar at Exalted).
- Default world factions include Palm Beach Pirates, Strand Merchants, Canopy Sanctuary, Kingdom of Kings, Deep Mine Consortium, and Mariners' Circle.

## Related

- [01-character.md](01-character.md) — Character page tabs
- Plan [012-reputation-system.md](../plans/012-reputation-system.md) — future grants and content hooks