# 119 — Redesign four map parts

**Commit:** `3e9261a` · Tue Dec 29, 2026 · *Redesign four map parts with connected terrain and Show terrain on the map.*

## What was done

- **World map** — Rebuilt Verdant Marches, Saltmere Reach (was Empty Land), Kingdom of Kings, and Sunscar Wastes (was Mines of the Deep) as illustrated 10×10 parts with roads that meet at shared borders.
- **Terrain** — Every cell has `terrainType` (`road`, `grass`, `desert`, `swamp`, `sea`, `mountain`, `object`) for later A* travel. Travel still uses Manhattan distance.
- **Places** — Kept woodcutting, mining, shop, monkeys, pirates, dungeon, and dragon boss. Added Pine Hollow, Pirate Cove, Tidewatch, Highmarket, and Oasis Camp. Each place marker sits on its landmark sprite, including Skull Sanctum on the skull.
- **Show terrain** — Map page button toggles the same semi-transparent terrain hues as Map Builder (`mapTerrainTypeOverlayColor` shared under `src/lib/map/`).
- **Tests** — Default map loader coverage for terrain, assets, places, and border roads.

## Outcome

The four-part world is a denser exploration map with connected paths and obstacles, existing activities remain testable, and players can preview traversal terrain on the live map.