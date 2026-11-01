# 046 — Config files folder structure refactoring

**Commit:** `74d8069` · Mon Jul 28, 2026 · *Config files folder structure refactoring*

## What was done

Standard config layout: loaders vs YAML.

- **`config/default/loaders/`** — TS entry points (`items.ts`, `map.ts`, `quests.ts`, etc.).
- **`config/default/yaml/`** — All `.yaml` data (map parts, monsters, quests, items, …).
- **Imports** — App code updated to new paths; **`system.md`** documents the layout.

## Outcome

Clear separation between “load/merge config” and raw world data files.
