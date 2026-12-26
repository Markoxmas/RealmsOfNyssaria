# 102 — Skill loadout persistence

**Commit:** · · *Persist five-slot skill loadout with other game save data.*

## What was done

- **`skills` in `PersistedState`** — Loadout saved and restored with map, tasks, quests, bosses, and shops when `persistEnabled` is true.
- **`sanitizeSkillLoadout`** — On load, drops unknown skill ids and duplicate slots while keeping five slots.
- **Plan 001** — Removed Book of Knowledge skills tab (class skills deferred to skill trees); marked loadout persistence done.

## Why

Players can keep their combat rotation across reloads once persistence is turned on, without re-dragging skills every session.