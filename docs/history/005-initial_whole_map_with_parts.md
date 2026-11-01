# 005 — Initial whole map with parts

**Commit:** `7bf9813` · Sun Jul 20, 2026 · *Initial whole map with parts*

## What was done

World-scale map: multi-part grid, config-driven, Redux-backed.

- **Config** — `map.yaml` (3×3 part grid, named parts like Verdant Marches) + `map.ts` loader; YAML parsed via `js-yaml`.
- **Types & lib** — Map part/grid/direction types; `parseMapConfig`, `buildMapGrid`, adjacency and boundary checks for navigation.
- **`mapSlice`** — Tracks current part coordinates; registered in the store.
- **Map UI** — `MapPage` shows current part name and arrow controls; `MapPartView` / `MapNavArrow` for moving between parts when allowed.

## Outcome

Player can move across a 3×3 world of map parts; per-part tile art not yet implemented.
