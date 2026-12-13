# 002 — Map travel between locations

**Status:** Planned (not implemented)

## Problem (today)

- On the **map part** view, the user can **click any place dot** and open that location’s **activity** screen immediately.
- There is **no character position within a part** tied to “you are here” vs “you want to go there.”
- The **task queue** has gather, craft, battle, dungeon, boss tasks, but **no travel task** between choosing a destination and doing work at that place.
- **v1-plans** already describe travel between locations as timed and queued; behavior does not match yet.

## Direction (target)

### Character location

- Track **where the character is** inside the current map part (place / tile coordinates), not only which **part** of the world grid they are in.
- To start an activity at **another** location in the same part (or rules TBD for cross-part later), the character must **travel** there first unless already at that place.

### Pathfinding and terrain

- Define how places connect inside a part (grid adjacency, explicit edges in config, or both—**to be decided**).
- Support **terrain** (or tile/edge types) that affect movement, e.g. **road**, **grass**, **mountain** (blocking or very slow), and other types as needed.
- Implement a **shortest-path** (or lowest **travel cost**) algorithm from current location to the chosen destination, respecting blocked cells and per-terrain **cost** or **time per step**.
- Document in config how terrain types map to travel time (and what is impassable).

### Travel time

- **Decide and document** a formula: e.g. sum of per-edge or per-tile costs along the chosen path, base speed, possibly modifiers later.
- **Mounts** (faster travel) and **portals** (instant or special routes) are **future** work—do not block the first version, but avoid designs that make them impossible to add.

### Task queue integration

- User flow should stay familiar: pick a **destination**, then choose **what to do** there (fight, gather, etc.) as today.
- When travel is required, the system **inserts a travel task** into the queue **before** the activity task(s), so the timeline is: **travel → then do the chosen action(s)**.
- Travel tasks use the same **timed queue / offline catch-up** model as other tasks.
- If the character is **already** at the destination, **no** travel task—activity queues directly.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| Config shape | Terrain per map tile, per place link, or navigation graph YAML |
| Same part only? | First slice: travel within one `mapPart`; world-part changes may stay as today or get travel later |
| Queue UX | One travel task per destination change vs merging consecutive travels |
| State persistence | Character `(row, col)` or `placeId` in Redux / `localStorage` |

## Out of scope for first delivery (this plan)

- Mounts, portals, flying, fast-travel unlocks.
- Full implementation details and code changes (separate feature/history when built).

## Why change

- Matches **v1** intent: meaningful map positioning and **planned travel time** instead of teleporting between activities.
- Sets up **terrain and pathfinding** once so later **mounts** and **portals** plug into cost/speed modifiers rather than replacing the whole model.