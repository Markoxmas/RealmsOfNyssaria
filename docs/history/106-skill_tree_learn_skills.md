# 106 — Skill tree learn skills

**Commit:** `ca0ff06` · Sun Dec 27, 2026 · *Add a warrior skill tree that unlocks combat skills with level points.*

## What was done

- **`skillTrees.yaml`** — Warrior tree of `learn-skill` nodes covering every current skill, with row/column layout and parent requirements.
- **Skill points** — One point per character level, including level 1. Unspent points are derived from level minus ranks spent.
- **Skills page tabs** — **Skill tree** shows dark unlearned icons, arrows, rank counts, and a red **Requires** hover line for locked children. Clicking an available node learns the skill and lights that icon. **Skills** lists only learned skills for the loadout.
- **Persistence** — Skill-tree ranks save with the loadout when persistence is enabled; unlearned loadout skills are dropped on load.
- **Parser and tests** — Tree YAML validation, learn guards, persist sanitization, and loadout rejection for unlearned skills.

## Outcome

Players unlock combat skills from a branching tree instead of seeing the full catalog at level 1, then drag learned skills into the five-slot loadout.
