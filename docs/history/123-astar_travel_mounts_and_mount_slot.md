# 123 — A* travel, mount terrain rules, and mount slot

**Commit:** `949aac1` · Tue Dec 29, 2026 · *Add A* map travel with mount bonuses and replace wings with a mount slot.*

## What was done

- **Pathfinding** — Travel uses 4-directional **A\*** on the world grid. Tile enter time comes from `game.yaml` terrain minutes, scaled by travel speed and the best owned mount bonus for that terrain.
- **Traversal** — Blocked objects are routed around; the destination may still be a blocked object. Sea and mountain tiles need the matching mount. Passable objects (`campfire`, `ship`) stay walkable.
- **Mounts** — Owned mounts combine by terrain (specialist bonus wins when higher). Sea/mountain mounts are used automatically on those tiles. Travel tasks store the chosen path and mount snapshot.
- **Wings removed** — Wing items and the starter wings flag are gone. The center equipment slot is **Mount** and shows the mount currently used on the character’s tile.
- **Map UI** — A **green dot** marks the live tile during travel; the path overlay shows the remaining route. Unreachable places cannot queue activities.
- **Docs & tests** — Feature docs, architecture, removed shipped **plan 003**, and Vitest coverage for A*, mount bonuses, and save migration from the old wings slot.

## Outcome

Map travel routes around obstacles, respects sea/mountain mounts, and uses owned mount speed bonuses. The character sheet **Mount** slot shows which mount is active on the current tile.
