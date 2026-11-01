# 006 — Example map part (5×5 grid)

**Commit:** `fadc572` · Sun Jul 20, 2026 · *Example map part implemented as 5x5 grid*

## What was done

Visual tile map inside one part, plus asset pipeline.

- **Map art** — Large set of PNG tiles under `public/assets/mapAssets/` (terrain, buildings, paths, etc.).
- **Part config** — `mapParts/verdant-marches.yaml`: 5×5 grid of tile placements; loader `loadMapPartTilesById`.
- **Parsing & validation** — `parseMapPartTilesConfig`, `validateMapTilePlacement`; map config links parts to tile files.
- **Rendering** — `MapTileSprite`, expanded `MapPartView` (CSS grid of sprites); `getMapAssetUrl` for asset paths.

## Outcome

Verdant Marches renders as a 5×5 illustrated map; other parts still names-only until they get tile configs.
