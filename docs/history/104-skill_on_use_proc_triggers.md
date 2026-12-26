# 104 — Skill on-use proc triggers

**Commit:** `26b7b1b` · *Chance-based procs from casting spells and physical attacks.*

## What was done

- **`onUseTriggers` in `skills.yaml`** — `chance`, `skillId` (dot/buff), `target` (`self` | `enemy`) on casting spells and physical attacks.
- **Battle sim** — Rolls procs after each primary hit; instant apply without loadout GCD/cooldown; `triggeredBySkillId` on `dotApply` / `buffApply` events.
- **Content** — Arcane Bolt 50% Ignite; Crushing Blow 50% Curse of Weakness.
- **UI** — Skill tooltips list proc lines.
- **Plans** — Removed shipped plan `001-combat-skills-improvements.md`; updated plan index and cross-links.

## Why

Lets primary skills apply DoTs/debuffs (or self buffs) without dedicating loadout slots, configurable per skill in YAML.