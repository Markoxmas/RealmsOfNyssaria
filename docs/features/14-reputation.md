# Reputation

Route: **Character** page → **Reputation** tab (`/character?tab=reputation`).

## Overview

- Factions and groups are defined in `reputations.yaml` (id, name, description, **levelThresholds**).
- Each reputation uses **eight** WoW-style standing labels: Hated, Hostile, Unfriendly, Neutral, Friendly, Honored, Revered, Exalted. `levelThresholds` lists the **minimum points** required for each label (strictly increasing; negative values allow hostile standing).
- Redux stores **current points per reputation id** (`reputation.pointsByReputationId`). When persistence is enabled, totals round-trip in the save snapshot.
- **Gaining or losing** points from quests, kills, crafts, or gathers is **not implemented yet** — all tracks display **0** points (Neutral with the default thresholds) until grant hooks ship.

## Reputation tab UI

- User sees one card per configured faction: **name**, **description**, current **standing label**, total **reputation points**, and a **progress bar** toward the next tier (full bar at Exalted).
- Default world factions include Palm Beach Pirates, Strand Merchants, Canopy Sanctuary, Kingdom of Kings, Deep Mine Consortium, and Mariners' Circle.

## Related

- [01-character.md](01-character.md) — Character page tabs
- Plan [012-reputation-system.md](../plans/012-reputation-system.md) — future grants and content hooks