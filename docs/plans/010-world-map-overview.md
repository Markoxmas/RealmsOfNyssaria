# 010 — World map overview (zoom out, jump between parts)

**Status:** Not implemented

## Problem (today)

- The **Map** screen ([04-map.md](../features/04-map.md)) shows **one map part** at a time: full tile art, place markers, terrain overlay, and travel path for that part only.
- The player sees **grid coordinates** (e.g. part 1,1 of N×N) and can move to **adjacent** parts only via **up / down / left / right**—one hop at a time, with no single view of the whole world.
- On a **2×2** (or larger) world, switching from e.g. **Verdant Marches** to **Sunscar Wastes** requires repeated arrow clicks and mental tracking of where each part sits relative to the others.
- There is **no overview** to pick a destination part quickly when planning travel, comparing regions, or finding “where is the boss / shop / dungeon?” across the grid.

## Direction (target)

Add a **world overview** mode on the map: **zoom out** (or toggle) to see **multiple map parts** (ideally the full configured world grid) at once, then **select a part** to jump the UI to that part’s **existing detailed map**—without replacing per-part gameplay, travel rules, or place screens.

### Zoom / navigation model (illustrative)

| Mode | What the player sees | Primary actions |
| --- | --- | --- |
| **Part view** (today) | One part: tiles, places, green “you are here”, path line, terrain toggle | Click places, queue activities, arrow to adjacent part |
| **World overview** (new) | Whole grid at a glance: each cell shows a **part thumbnail** or stylized region, part **name**, optional **character** indicator if they are in that part | Click a part → return to **part view** focused on that part; optional zoom animation |

**Important:** Overview navigation changes **which part is on screen** (and saved **map UI** focus in [`mapSlice`](../../src/features/map/mapSlice.ts) / `partEntered`)—it does **not** teleport the **character**. Travel to places in another part still queues **travel tasks** from the character’s real tile ([A\* travel](../../docs/history/123-astar_travel_mounts_and_mount_slot.md)). If the selected part is not where the character is, the green dot appears only when viewing the character’s current part (same as today when browsing away).

### Product goals

1. **Orientation** — See all regions in one glance (names, relative position, roads between parts if art allows).
2. **Faster part switching** — One click from overview to any **existing** part, not only orthogonally adjacent hops.
3. **Scale** — Layout should still work when the world grid grows beyond 2×2 (from map config, not hardcoded).
4. **Idle tone** — No twitch requirement; mouse/tap and keyboard shortcuts are enough.

## What already exists (build on)

| Layer | Today |
| --- | --- |
| World grid | Map parts in config; `defaultMapPartTilesById`, part ids, grid row/col in [`mapSlice`](../../src/features/map/mapSlice.ts) |
| Part art | Per-part tile PNGs under `public/assets/mapAssets/` |
| Routes | `/map` — part detail; place routes under `/map/:partId/place/...` |
| Character location | `character.mapLocation` — **part id + tile**; separate from UI “viewing” part |
| Adjacent navigation | Arrow controls call `partEntered` when moving between neighbors |
| Book of Knowledge | Map tab lists regions — complementary, not a interactive overworld |

Reuse **part metadata** (id, display name, grid position) from existing loaders; avoid duplicating a second world definition.

## UX options (pick one or combine for v1)

| Approach | Pros | Cons |
| --- | --- | --- |
| **Toggle “World map”** button on `/map` | Clear mode switch; easy to discover | Two modes to polish |
| **Zoom slider / pinch** (part ↔ world) | Fluid metaphor | More implementation; mobile gesture testing |
| **Minimap corner** (always visible) | Context while in part view | Small targets on large grids; may duplicate toggle |
| **Keyboard** (e.g. `M` for world) | Power users | Needs hint in UI |

**Recommended first slice:** **World map** toggle on the Map page header: full-grid overview → click part → part view. Add minimap or pinch later if needed.

### Overview cell content (per grid slot)

- **Empty cell** (no part configured) — disabled or hidden, matching grid holes if any.
- **Part cell** — label (part name), optional **static thumbnail** (downscaled composite, placeholder color, or single representative asset — **art pipeline TBD**).
- **You are here** (world scale) — badge on the part that contains the character’s `mapLocation.partId`.
- **Viewing** indicator — which part is selected if different from character (optional outline).

No need to show every place dot at world zoom; place detail stays in part view.

## Config & assets (illustrative)

- **Grid size and part positions** — already implied by world map config / part registration (**verify single source of truth** in `src/config/default/yaml/` and loaders).
- **Optional `worldMap.yaml`** — per-part overview thumbnail id, icon, short tagline — **only if** thumbnails are not auto-generated from part bounds.
- **No new travel rules** in YAML for v1 overview.

## Runtime & routing

| Topic | Notes |
| --- | --- |
| **State** | Extend map UI state: `viewMode: 'part' \| 'world'` and/or `zoomLevel`; persist optional “last overview” preference — **TBD** |
| **URL** | `/map` part view vs `/map/world` or query `?view=world` — **TBD** (deep-link world view for bookmarks) |
| **partEntered** | Selecting a part from overview sets viewing row/col/part id same as arrow navigation |
| **Queue / travel** | Unchanged |

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `src/lib/map/` | Resolve world grid dimensions, part at (row,col), neighbors — reuse/extend existing helpers |
| `src/features/map/` | View mode, selected part, sync with `partEntered` |
| `src/pages/map/MapPage.tsx` | Toggle, layout: part canvas vs overview grid |
| `src/components/map/` | `WorldMapOverview`, `WorldMapPartCell`, optional minimap |
| Assets | Thumbnails or generated previews — **TBD** |
| `docs/features/04-map.md` | Player-visible overview behavior |
| Tests | Grid selection pure functions; shallow render overview — **scope TBD** |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Thumbnail source | Auto-capture from part tiles vs hand-authored overview image per part |
| Animation | Instant switch vs zoom transition |
| Mobile | Pinch vs button-only for v1 |
| Empty world cells | Show grey void vs compact grid |
| Character on other part | Highlight only, or offer “view my location” shortcut from overview |
| Map builder | Whether dev tool exports overview assets |

## Suggested implementation order

1. **Read-only overview** — static grid, names from config, click → `partEntered` + part view.
2. **Character part highlight** on overview from `character.mapLocation`.
3. **Toggle + docs** in `04-map.md`.
4. **Thumbnails / polish** (art or generated).
5. **Optional** minimap, pinch zoom, URL mode.

## Related docs

- [04-map.md](../features/04-map.md) — current part view and arrows
- [01-character.md](../features/01-character.md) — map location on character
- [architecture.md](../architecture.md) — `map/`, map parts YAML
- [history/119-redesign_four_map_parts.md](../history/119-redesign_four_map_parts.md)
- [history/005-initial_whole_map_with_parts.md](../history/005-initial_whole_map_with_parts.md)

## Why change

As the world grows beyond a single screen of detail, **adjacent-only arrows** are fine for immersion but poor for **navigation**. A **world overview** keeps the rich per-part map for play while giving a **strategic layer** to jump between regions quickly—without breaking travel, queueing, or config-driven world layout.