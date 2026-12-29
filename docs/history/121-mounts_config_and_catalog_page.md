# 121 — Mounts config and catalog page

**Commit:** `215efb8` · Tue Dec 29, 2026 · *Add mounts config, ownership state, and catalog UI.*

## What was done

- **Nav & route** — **Mounts** in main nav (`/mounts`), empty shell replaced with catalog page; feature docs renumbered for menu order (`05-mounts` … `12-settings`).
- **Config** — `mounts.yaml` + loader: six sample mounts (one per type) with `speedIncreasePercent`; JPEG assets under `public/assets/mounts/`.
- **Plan 003** — Terrain/object traversal rules and mount speed formulas aligned with shipped `terrainType` and mount types (general, specialists, sea, mountain).
- **Redux** — `mounts` slice with `ownedMountIds` and `mountUnlocked`; default owns all mounts for testing; optional persistence when saves are enabled.
- **UI** — Scrollable owned-mount list; detail shows image, name, and speed copy (general mounts state percent only; specialists name terrain and note sea/mountain crossing).
- **Lib** — Parse/load mounts config, asset URLs, terrain bonus copy, sanitize owned ids; Vitest coverage.

## Outcome

Players can open **Mounts** and browse owned mount art and bonuses from config. Map travel still uses Manhattan distance until plan 003 pathfinding wires mount rules into the queue.