# 091 — Skills nav, yaml config, and catalog preview

**Commit:** `3324a05` · Fri Dec 18, 2026 · *Add Skills nav, skills.yaml config, and catalog preview page.*

## What was done

- **Nav & route** — **Skills** after Character (`/skills`); feature docs renumbered for menu order (`02-skills` … `10-map-builder`).
- **`skills.yaml`** — Example skills for `casting-spell`, `physical-attack`, `dot`, `channeling-spell`, and `buff` with cooldown/duration, damage scaling (`baseDmg`, `coefficient`, `scalingStat`), ticks where needed, and buff `affected` / `affectedStats`.
- **Parser & types** — `lib/skills/parseSkillsConfig.ts`, `types/skills/`, loader `loaders/skills.ts`, Vitest coverage.
- **UI** — `SkillsPage` + `SkillCard` lists every config skill with icons under `public/assets/skills/`.
- **Docs** — `docs/features/02-skills.md`, architecture assets/yaml list, plan **005** points at `skills.yaml`.

## Outcome

Players can browse all defined combat skills from config on the Skills screen; simulation and loadouts do not use them yet.