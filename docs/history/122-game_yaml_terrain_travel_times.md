# 122 — Game YAML terrain travel times

**Commit:** `706b246` · Tue Dec 29, 2026 · *Add game.yaml terrain travel times and hook Manhattan travel duration.*

## What was done

- **`game.yaml`** — First slice of global game config (plan 002): `travel.referenceTravelSpeed` and **minutes per tile** for each map terrain (testing values: road 1, grass 2, desert/swamp/sea 3, mountain/object 2).
- **Loader & parse** — `loaders/game.ts`, `parseGameConfig`, typed `GameConfig` / `GameTravelConfig`; Vitest for parser.
- **Travel duration** — Manhattan legs sum per-step cost from map-part `terrainType` (default grass); character **travel speed** scales times; `buildTravelTask` uses this instead of uniform squares/hour.
- **Partial travel** — In-progress position on the path uses the same per-tile costs; new travel tasks store `travelSpeed` (optional on old persisted legs → reference speed).
- **Docs** — `docs/features/03-tasks.md`, `docs/architecture.md`.

## Outcome

Queue and map travel countdowns reflect **terrain** along the current Manhattan route; A*, blocked objects, and mounts are still unchanged.