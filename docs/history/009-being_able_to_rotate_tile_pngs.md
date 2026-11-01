# 009 — Being able to rotate tile PNGs

**Commit:** `5ae1fc2` · Sun Jul 20, 2026 · *Being able to rotate tile pngs*

## What was done

Optional rotation per tile in config and UI.

- **`mapTileRotate` type** — Allowed rotation values for placements.
- **`parseMapPartTilesConfig`** — Reads rotation from YAML.
- **`MapTileSprite`** — Applies CSS transform from config.
- **Sample tile** in `verdant-marches.yaml` uses rotation.

## Outcome

Same PNG assets can be reused in four orientations without duplicate files.
