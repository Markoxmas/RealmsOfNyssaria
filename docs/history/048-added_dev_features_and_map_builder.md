# 048 — Added dev features and map builder

**Commit:** `4a5dbef` · Tue Jul 29, 2026 · *Added dev features and map builder*

## What was done

Dev-only tooling to author map parts visually.

- **`devFeaturesEnabled`** — Gate dev routes and nav entry.
- **Map builder** — Canvas grid, asset palette, drag tiles, rotate, place names; export **`buildMapPartTilesYaml`**.
- **`mapBuilderSlice`** — Editor state in Redux; **`MapBuilderPage`** under `src/dev/`.
- **`system.md`** — Notes on dev features.

## Outcome

Build/edit map part YAML from the browser when dev mode is on.
