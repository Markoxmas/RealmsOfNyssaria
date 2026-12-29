# 003 — Map travel: terrain, roads, and pathfinding

**Status:** Not implemented

## Problem (today)

- Travel uses **Manhattan routing** across the world grid: move in a straight horizontal line, then vertical (or equivalent), **one square at a time**, with **uniform** cost per square (`travelSpeed` squares/hour from character/wings).
- **Map parts** are mostly **visual decorations** (`tiles[]` with `asset`, optional `place`, activities). There is no **traversability** layer: players can path through castles, water art, and off-road tiles as if every square were open.
- **Distance** is tile count only; **roads** (arrow assets in YAML) are hints for the eye, not rules for movement.
- **Queued travel tasks**, partial cancel, green path overlay, and cross-part movement already work ([04-map.md](../features/04-map.md), history ~085–087). This plan upgrades **which squares are legal** and **how long each step takes**, without throwing away that pipeline.

## Direction (target)

Introduce a **navigation grid** per map part (and rules at part boundaries) so travel follows **roads and open terrain**, **blocks** obstacles (castles, cliffs, buildings), and uses a **shortest-time path** from A → B. Content authors define terrain in YAML; the sim uses the same path for queue time, live playback, and cancel/partial progress.

### Map elements (authoring model)

Separate **what you see** from **how you move**:

| Layer | Purpose |
| --- | --- |
| **Visual** | Existing `asset`, `rotate` — PNG on the tile (roads, palms, castle sprite). |
| **Terrain / traversal** | Per-tile **`terrainType`** (`road`, `grass`, `desert`, `swamp`, `sea`, `mountain`, `object`) → passable?, base **movement cost**, mount bonuses. |
| **Place / activity** | Existing `place`, `shop`, `monsterBattle`, etc. — usually on a **passable** tile adjacent to obstacles, not inside blocked cells. |

**Blocked vs slow:** **Road / grass / desert / swamp** are normal ground (costs **to be tuned**; grass covers off-road and “forest” look). **`sea`** and **`mountain`** are **impassable on foot** unless the active mount allows them (see **Mounts** below). **`object`** tiles depend on the prop:

| Object kind | Traversal |
| --- | --- |
| **Passable** (map builder: Object passable — e.g. campfire, ship) | Walkable at **grass-equivalent** speed/cost. |
| **Blocked** (castles, huts, walls, most structures) | **Not** walkable; pathfinder must **route around** them. |
| **Place / activity** on a blocked object tile | Player may still **travel to that destination cell** (shop, dungeon entrance, etc.); intermediate steps cannot cut through other blocked cells. |

Terrain ids match **`MapTerrainType`** and map-part YAML `terrainType` (map builder paint is **done**).

### Defining the grid per map part

Options (**pick one in implementation**; document in architecture):

1. **`terrainType` per tile** — **shipped** on `mapParts/*.yaml` tiles (default implicit `grass` where omitted during migration).
2. **Dense `navigation` matrix** — optional alternative for editors.
3. **Asset rules** — map builder categories map assets to default `terrainType` and **passable vs blocked** `object` footprints (**partially shipped** in dev tooling).

**Places** must be reachable (validate at load). **Multi-tile props** mark `object` + blocked footprint; pathfinding goes around unless the goal is that cell.

**Part edges:** Keep current world-wrapping / adjacent-part rules; only allow steps into neighbor parts on **passable** edge tiles (**to be decided** for empty `empty-land` parts).

### Pathfinding (fastest route)

- Graph: **4-directional** grid (N/E/S/W); **8-directional** optional later for diagonals on roads (**to be decided**).
- **Edge weight** = time to enter tile = `baseMsPerSquare × terrain.movementCost ÷ effectiveSpeed`, where `effectiveSpeed` is character `travelSpeed` (and later mount modifiers). Weights are **non-negative**; optimize **minimum total time**, not minimum tile count.
- **Algorithm: A\*** (weighted grid pathfinding). Priority = `g(n) + h(n)` where `g` is accumulated time along the path so far and `h` is an **admissible** underestimate of remaining time to the goal (e.g. Manhattan distance to B × **minimum** time per step on any passable terrain). Blocked / impassable cells are omitted from the graph (or treated as infinite cost). Same optimality as Dijkstra for a single A → B query, but typically explores fewer cells. Implement in `src/lib/map/` (e.g. `findShortestTimeTravelPath` or `buildAStarTravelPath`) with Vitest fixtures (walls, mixed terrain, unreachable targets).
- Output: ordered list of `CharacterMapLocation` — same shape as today’s `buildManhattanTravelPath` so **travel tasks**, **partial cancel**, and **map polyline** reuse one path builder.
- **No path:** if B is unreachable, block queueing the activity and show a clear UI error (**to be decided**: nearest reachable adjacent tile).

Replace `buildManhattanTravelPath` usage with **`buildShortestTravelPath`** (name TBD) when terrain data exists; optional fallback to Manhattan for parts without navigation data during migration.

### Travel duration

- Replace uniform `distanceSquares` with **sum of per-step costs** along the chosen path.
- `getTravelDurationMs` becomes **per-segment** or accepts total **weighted distance** (document the unit: “equivalent road squares”).
- **Projected position** and **queue reschedule** must call the **same** pathfinder so estimates match playback.

### Example maps

- Default parts (**Verdant Marches**, **Saltmere Reach**, **Kingdom of Kings**, **Sunscar Wastes**) already include a continuous **road network**, mixed `terrainType` cells, water, mountains, and **blocked** object footprints. Pathfinding still needs to consume that grid so travel goes around huts, castles, and walls, and prefers faster roads over grass/forest.
- Align visual path assets with navigation `road` cells so map art matches movement.

### Skills page / UI (map only)

- **Path preview** when selecting a place (optional v1): show computed route before queueing.
- Green line overlay follows **shortest-time polyline**, not Manhattan.
- Map **legend** or dev overlay for terrain (**optional**).

## Mounts (config shipped; sim + UI later)

**Config:** [`mounts.yaml`](../../src/config/default/yaml/mounts.yaml) — each mount has `id`, `name`, `icon` (`public/assets/mounts/<icon>.png`), `type`, and **`speedIncreasePercent`**.

**Speed bonus (where the mount applies):**

\[
\text{effectiveSpeed} = \text{baseTravelSpeed} \times \left(1 + \frac{\text{speedIncreasePercent}}{100}\right)
\]

Examples: **100%** → 2× speed → **half** travel time; **200%** → 3× speed → **one-third** travel time. Only the **active** mount’s bonus applies on tiles where that mount’s rules say it applies; other terrains use base speed (no specialty bonus).

| `type` | Speed bonus applies on | Traversal unlock |
| --- | --- | --- |
| **general** | `road`, `grass`, `desert`, `swamp` | — |
| **grass** | `grass` only (strong bonus; no bonus elsewhere) | — |
| **desert** | `desert` only | — |
| **swamp** | `swamp` only | — |
| **sea** | `sea` only (when swimming) | **`sea` tiles passable** (swim); without a sea mount, `sea` is blocked |
| **mountain** | `mountain` only (when flying) | **`mountain` tiles passable** (fly over); without a mountain mount, `mountain` is blocked |

**No mount / wrong mount:** `road`, `grass`, `desert`, `swamp`, passable `object` — walk at base speed (plus **general** mount bonus if equipped). **`sea`** and **`mountain`** — **obstacles** unless the player has the corresponding mount type active.

**Ownership / UI:** stored on character or inventory (**to be decided**); **Mounts** nav screen is a placeholder ([05-mounts.md](../features/05-mounts.md)). Pathfinder must recompute edge weights when the active mount changes.

**Sample mounts (one per type):** Steadfast Courser (general 40%), Verdant Stag (grass 90%), Dune Strider (desert 90%), Bog Walker (swamp 120%), Tidefin Seahorse (sea 70%), Cloudwing Drake (mountain 60%).

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `mounts.yaml` + loader | Mount types, icons, speedIncreasePercent (**shipped**) |
| `mapParts/*.yaml` | Visual tiles + `terrainType` / object passability per cell |
| `src/lib/map/` | Parse grid, build nav graph, **A\*** shortest-time path, weighted duration |
| Tasks / travel slice | Path in travel task or recomputed from from/to + config version |
| Map UI | Path line, errors for unreachable targets |
| Map builder (dev) | Terrain paint + `terrainType` in YAML (**done**); blocked footprints, validate places (**stretch**) |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Default terrain | Implicit grass on cells with only global background art |
| Diagonals | 4-way only vs 8-way on roads |
| Cross-part paths | Single world graph vs path per part stitched at borders |
| Content migration | Manhattan fallback until all parts have navigation data |
| Dungeons/shops | Activities only on named places; no path into `blocked` |

## Suggested implementation order

1. **Terrain config** + parser + validation.
2. **Navigation grid** for one map part (Verdant Marches) + blocked footprints.
3. **A\*** pathfinder in `lib/map` + tests (known grids with walls and terrain costs).
4. Wire **travel task duration** and **path polyline** to new path.
5. **Queue projection** / cancel / reschedule regression tests.
6. Second example map + doc updates in **04-map.md**.

## Related docs

- [04-map.md](../features/04-map.md) — travel queue, path overlay, place activities
- [01-character.md](../features/01-character.md) — `travelSpeed`, wings
- [10-map-builder.md](../features/10-map-builder.md) — dev tooling (may grow terrain paint)
- [architecture.md](../architecture.md) — map config layout

## Out of scope (this plan)

- Real-time click-to-walk player control (still queue-only).
- NPC caravans or dynamic road destruction.
- Combat on the overworld map.

## Why change

- **Roads and obstacles** make the map feel like a world instead of a spreadsheet.
- **Shortest-time paths** reward staying on roads and set up **mounts** without rewriting travel again.
- **YAML-driven terrain** keeps authoring consistent with the rest of the config packs.