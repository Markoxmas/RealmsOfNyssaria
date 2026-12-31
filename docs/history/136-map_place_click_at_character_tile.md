# 136 — Map place dot clickable on current tile

**Commit:** · Thu Dec 31, 2026 · *Fix place markers blocked when standing on the same tile.*

## What was done

- **`MapCharacterMarker`** — `pointer-events-none` on the character overlay so the full-cell green marker no longer intercepts clicks meant for the red place dot beneath it.
- **Docs** — [04-map.md](../features/04-map.md) notes place dots work when the “you are here” dot shares the tile.

## Outcome

At locations like Palm Forest, players can open place activities from the map even when their character marker sits on that city’s tile.