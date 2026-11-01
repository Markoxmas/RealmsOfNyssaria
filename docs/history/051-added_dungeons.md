# 051 — Added dungeons

**Commit:** `1c44d47` · Thu Jul 31, 2026 · *Added dungeons*

## What was done

Fixed multi-fight dungeon runs at map places.

- **Config** — `dungeons.yaml`; places reference dungeon IDs; dungeon monster chains.
- **Simulation** — **`simulateDungeonTask`**; sequential fights, aggregated drops/XP.
- **Tasks & UI** — **`DungeonTaskForm`**, **`DungeonTaskQueueItem`**; Battle page dungeon view state.
- **Sync** — **`BattleCharacterSync`** extended for dungeon progression; persistence for dungeon tasks.

## Outcome

Queue a dungeon from a location; fight through ordered encounters with battle viewer support.
