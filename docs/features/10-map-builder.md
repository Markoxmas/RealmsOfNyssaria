# Map Builder (dev)

Route: `/dev/map-builder` (side menu when dev features are enabled).

## Overview

- Developer tool to **author map part tile YAML** for the game config.

## Builder

- User places and edits **tiles** on a builder canvas (palette grouped by category: Path, Mountains, Grass, Desert, Water, Object block/passable).
- **Terrain paint** — Toggle a terrain type (`road`, `grass`, `desert`, `swamp`, `sea`, `mountain`, `object`); **click** cells to set that square’s terrain, or **drop** an asset while a terrain is active to record both. Click the active terrain button again to turn paint mode off. Painted cells show a saturated semi-transparent overlay (distinct hues e.g. teal swamp vs purple mountain); travel rules do not use this yet.
- User selects cells to inspect or edit **tile properties** (places, monsters, dungeons, boss, gather items, etc. per builder panels).
- User can **move**, **remove**, or **clear** tiles (including keyboard delete on a selection). Clearing the map also clears painted terrain.
- User can **export generated YAML** for map part config to copy into `src/config/default/yaml/mapParts/`. Export adds optional **`terrainType`** on each affected cell (asset-only rows include `terrainType` when painted; terrain-only rows omit `asset`).
