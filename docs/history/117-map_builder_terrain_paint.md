# 117 — Map builder terrain paint

**Commit:** `07fee2d` · Mon Dec 28, 2026 · *Add terrain paint mode to map builder.*

## What was done

- **`MapTerrainType`** — `road`, `grass`, `desert`, `swamp`, `sea`, `mountain`, `object` on optional `terrainType` in map tile YAML.
- **Map builder** — Toggle terrain buttons, click-to-paint, apply on asset drop, light cell tints; export via **`buildMapPartTilesYamlFromBuilder`** (terrain-only cells without `asset`).
- **Parse / map view** — Loader accepts `terrainType`; game map skips rendering tiles without `asset` (travel rules unchanged).
- **Tests** — YAML merge, parser, slice terrain actions.
- **Docs** — [10-map-builder](../features/10-map-builder.md).

## Outcome

Authors can paint traversal terrain while building map parts; runtime travel still ignores `terrainType` until plan 003 lands.