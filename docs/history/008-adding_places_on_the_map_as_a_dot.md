# 008 — Adding places on the map as a dot

**Commit:** `5d2e2df` · Sun Jul 20, 2026 · *Adding places on the map as a dot*

## What was done

Named locations on the tile map, clickable markers.

- **`MapPlaceMarker`** — Dot overlay on tiles that define a `place` name.
- **Config** — Tile entries can set `place:` (e.g. Sentinel Tower, Quiet Graves); parser/types extended.
- **`MapPartView`** — Renders markers on top of the tile grid.

## Outcome

Map shows visitable place names as dots; foundation for place-specific task screens.
