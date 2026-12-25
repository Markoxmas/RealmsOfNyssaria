# 092 — Skill loadout drag-and-drop

**Commit:** `7c844de` · Fri Dec 18, 2026 · *Add five-slot skill loadout with drag-and-drop and skill timing UI.*

## What was done

- **`skills.yaml`** — Cooldown/duration semantics documented in header; cast time, physical CD, DoT/channel/buff windows with explicit `cooldown: 0` where unused.
- **Loadout state** — `features/skills/skillsSlice` with five-slot `loadout`; `lib/skills/applySkillLoadoutDrop` (catalog → leftmost slot or target slot, slot swap/move, no duplicate ids).
- **Skills UI** — Loadout bar on top; catalog as draggable icons; hover tooltips (`SkillTooltipPanel`); removed full-card list layout.
- **Tests** — `applySkillLoadoutDrop`, `formatSkillTimingSummary`, `skillsSlice`.
- **Docs** — `docs/features/02-skills.md`, architecture `skills/` slice.

## Outcome

Players can assign and reorder up to five skills in a session loadout from the Skills page; combat does not consume the loadout yet.