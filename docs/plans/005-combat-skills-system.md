# 005 — Combat skills system

**Status:** Partially implemented (casting spells, physical attacks, DoTs, and channeling spells)

## Problem (today)

- **v1** calls for **class-appropriate combat abilities** ([v1-plans.md](../v1-plans.md)). Skills YAML, the Skills page, and a five-slot loadout exist.
- Combat now resolves **casting-spell**, **physical-attack**, **dot**, and **channeling-spell** skills with slot priority, cooldowns, cast time, DoT ticks, channel ticks, and a 1s global cooldown after instant physical attacks and DoT applies. Empty loadouts still fall back to basic attacks.
- Buff skills are defined in config but skipped in simulation.
- Book of Knowledge documents monster stats and drops, not abilities.

Without a shared **skill system**, classes (warrior, mage, ranger) cannot diverge in combat, and future content (dungeons, bosses, PvE tuning) stays stuck on plain attacks.

## Direction (target)

Introduce a **config-driven combat skill system** used by **characters and monsters** (monsters can be phased in after player skills work).

### Skill definitions (YAML / config)

- Skills live in **`src/config/default/yaml/skills.yaml`** (parsed via `loaders/skills.ts`), not hardcoded in React.
- Each skill describes at least:
  - **Identity** — id, name, icon ref, which **classes** or **actors** can use it.
  - **Targeting** — self, enemy, etc. (v1 scope **to be decided**).
  - **Timing model** — one or more of:
    - **Instant** — applies on use.
    - **Cast time** — delay before effect; may be **interrupted** on death (**to be decided**).
    - **Channel** — effect over a window; tick events or single end effect (**to be decided**).
  - **Cooldown** — duration before the skill can be used again (fight-scoped vs persistent across queue—**to be decided**).
  - **Resource cost** — mana, energy, rage, or none (**to be decided**; ties to character stats).
  - **Effects** — damage, heal, shield, apply **buff/debuff** by id, modify stats, etc.

### Buffs and debuffs

- **Status effects** defined in config: id, duration, stacking rules (refresh, max stacks), stat modifiers, damage-over-time, stun/silence (**which disables casting**—**to be decided**).
- Combatants carry an **active effects** list during simulation; events record applies, ticks, expires, and dispels.
- Extend or supplement **`BattleEvent`** (or add typed sub-events) so playback and task duration include skill and aura timing.

### Simulation and queue

- Battle simulator chooses **when to use skills** according to rules:
  - **Player / idle tasks:** default **rotation or priority list** in config (or per-class loadout) so **unattended** fights match watched fights—no separate “manual only” sim unless we explicitly add player input mode later.
  - Respect **cooldowns**, cast/channel **GCD** if any, and **CC** (cannot cast while stunned, etc.).
- Pre-queued battle tasks must include skill usage in the event timeline so **`endsAt`** and cancel loot ([03-tasks.md](../features/03-tasks.md)) stay consistent.

### Character progression and UI

- Character knows **available skills** (by class/level/unlocks—**to be decided**).
- **Loadout** — which skills are equipped and optional priority order for auto-use (**to be decided**).
- **Battle view** — show casts, channels, cooldown swirls, active buffs/debuffs on character and monster.
- **Book of Knowledge** — skill and status-effect entries when unlocked.

### Monsters and bosses

- Monsters reference skill ids from the same catalog; bosses may use longer cooldowns and phase skills later.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| Terminology | “Skills” vs “spells” in UI and YAML (unify on one public term) |
| Player input | Idle-only rotation at v1 vs optional active casting in battle view |
| Offline fairness | Same rotation seed/rules for sim at queue time vs live |
| Event schema | Extend `BattleEvent` vs discriminated union of event types |
| Resources | Global mana pool, per-class resources, or cooldown-only |
| Scope slice | Player skills first, then monster skills, then dungeon/boss kits |

## Related docs

- [03-tasks.md](../features/03-tasks.md) — queue Est. vs RNG schedule; partial fight state with channels and buffs on cancel.

## Out of scope for first delivery (this plan)

- Implementing parsers, sim changes, or UI.
- PvP, skill trees with hundreds of nodes, or proc-based passives (unless folded into buff system later).

## Why change

- Delivers **v1 class fantasy** (warrior / mage / ranger) beyond stat sticks.
- One **engine skill layer** scales to monsters, bosses, and future content without bolting on one-off battle hacks.
- **Config-authored** skills match the rest of the world (YAML + Book of Knowledge).