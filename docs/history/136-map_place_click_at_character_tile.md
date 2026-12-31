# 136 — Map place dot clickable on current tile

**Commit:** `4ac1e7f` · Thu Dec 31, 2026 · *Fix map place dots blocked by character marker overlay.*

## What was done

- **`MapCharacterMarker`** — `pointer-events-none` on the character overlay so the full-cell green marker no longer intercepts clicks meant for the red place dot beneath it.
- **Docs** — [04-map.md](../features/04-map.md) notes place dots work when the “you are here” dot shares the tile.

## Outcome

Clicking a place marker on the tile where your character stands opens the place activity screen again.