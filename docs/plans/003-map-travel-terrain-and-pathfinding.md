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
| **Terrain / traversal** | Per-tile (or per-cell) **terrain id** → passable?, base **movement cost**, optional **tags** (`road`, `water`, `flight-only`). |
| **Place / activity** | Existing `place`, `shop`, `monsterBattle`, etc. — usually on a **passable** tile adjacent to obstacles, not inside blocked cells. |

**Blocked vs slow:** A **castle** might occupy a 2×2 footprint of `blocked` cells; **forest** off-road might be passable but **slower** than `road`. **Water** might be blocked on foot until swimming mounts exist.

First delivery can use a small **terrain catalog** in config:

```yaml
# terrain.yaml (illustrative)
terrains:
  - id: road
    passable: true
    movementCost: 1.0      # multiplier vs baseline square
    tags: [road, ground]
  - id: grass
    passable: true
    movementCost: 1.5
    tags: [ground]
  - id: forest
    passable: true
    movementCost: 2.0
    tags: [ground]
  - id: water
    passable: false        # true when swim mount rules exist
    tags: [water]
  - id: blocked
    passable: false
    tags: []
```

### Defining the grid per map part

Options (**pick one in implementation**; document in architecture):

1. **`terrainId` per tile entry** — extend `mapParts/*.yaml` tiles with `terrain: road` (default `grass` for empty cells).
2. **Dense `navigation` matrix** — `rows × cols` of terrain ids (fast for editors; explicit for every cell).
3. **Paint rules** — asset → default terrain (e.g. `arrowStraight` → `road`, `castle` → `blocked` footprint); overrides per tile.

**Places** must sit on passable tiles (validate at load). **Multi-tile props** (castle, lake) define **footprint** rectangles of `blocked` or special terrain.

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

## Future: mounts (out of first slice, design now)

Store **mount type** on character or inventory; apply **speed multipliers per terrain tag**:

| Mount style | Typical rule (illustrative) |
| --- | --- |
| **Walking** | Bonus on `road` / `ground`; normal elsewhere; no water |
| **Swimming** | `water` passable + bonus; slow on `road` |
| **Flying** | Ignores ground obstacles; only `flight-only` no-fly zones block; different baseline speed |

YAML: mounts reference `speedModifiers: { road: 1.2, water: 0.5, … }` and `allowedTags` / `ignoredTags`. Pathfinder recomputes weights when mount changes.

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `terrain.yaml` + loaders | Terrain definitions, tags, costs |
| `mapParts/*.yaml` | Visual tiles + terrain/footprints per cell |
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