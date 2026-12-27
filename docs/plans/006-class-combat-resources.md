# 006 — Class combat resources (MP, rage, and beyond)

**Status:** Not implemented

## Problem (today)

- Combat skills are gated by **cooldowns**, **GCD**, active **DoTs/buffs/channels**, and loadout priority only — there is **no spendable resource** (mana, rage, energy, etc.).
- A single global **mana pool** is not enough: **classes will differ**. Some casters use **MP** (regen over time); warriors might **build rage** from damage taken or dealt and **spend** it on abilities; other archetypes may use **energy**, **focus**, or **combo points** later.
- Skills in `skills.yaml` have no **resource cost** field tied to a class-specific resource id.
- Battle simulation, queue estimates, and the battle HUD have no model for current/max resource, generation, or spend failures.

## Direction (target)

Introduce a **config-driven combat resource system** where each **class** (and optionally subclass) declares **which resources** exist and how they behave in fights; skills declare **costs** against those resources; the battle sim enforces costs with the same deterministic RNG as today. Class ids should align with [007-config-driven-classes-and-subclasses.md](007-config-driven-classes-and-subclasses.md); subclasses with [002-skill-trees.md](002-skill-trees.md).

### Resource definitions (YAML)

Add config (location **to be decided**, e.g. `classes.yaml` extension or `combat-resources.yaml`) describing **resource types** and **per-class bindings**:

| Concept | Examples |
| --- | --- |
| **Resource id** | `mana`, `rage`, `energy` |
| **Display** | Name, bar color, combat HUD order |
| **Pool** | `max` (flat or from stats), `start` (full / empty / percent — **to be decided**) |
| **Regen / decay** | MP regen per second; rage decay out of combat only if applicable |
| **Generation rules** | Rage +N on auto-attack hit, +M on damage taken, etc. |

A class lists **one or more** active resources (e.g. mage: `mana` only; warrior: `rage` only; hybrid **to be decided**).

### Character & persistence

- Store **max** and **current** combat resources on the character (or battle-only runtime reset per fight — **to be decided** for out-of-combat state).
- When [005-full-save-persistence.md](005-full-save-persistence.md) ships, persist resource **caps** (and optionally out-of-combat values) with the character slice.
- **Talent / stat bonuses** (plan 002) may modify max pool, regen, or generation rates.

### Skills

- Extend `skills.yaml` (or skill schema) with **resource costs**, e.g. `{ resourceId: mana, amount: 30 }` or multiple costs.
- Skills with unmet cost are **skipped** in rotation (same as cooldown-not-ready).
- **0 cost** remains valid. Monster skills use the same schema where monsters have a resource profile (**to be decided** — simplified infinite pool vs monster-specific caps).

### Battle simulation

- Track per-actor resource state through the **event timeline** (fight start values, regen ticks, spend on skill start/complete — **to be decided** timing).
- **Generation** hooks on `damage`, `attack`, `kill`, etc., driven by class config.
- **Deterministic** queue estimates and live playback must match (seeded RNG; no drift between reconcile and HUD).
- Extend `BattleEvent` (or add kinds) for resource changes so playback and tests can assert spend/regen.

### Battle HUD

- Show the **active class resource bar(s)** on the character panel (under HP/EXP context or beside cast bar — **to be decided**).
- Optional numeric text; tooltips for regen/generation rules later.

### Scope boundaries (first slice)

Pick **one** class resource to prove the pipeline end-to-end (e.g. **mana** on mage + **rage** on warrior), then generalize.

## Related docs

- [002-skill-trees.md](002-skill-trees.md) — subclass trees; stat nodes may touch pools
- [007-config-driven-classes-and-subclasses.md](007-config-driven-classes-and-subclasses.md) — class catalog for resource bindings
- [005-full-save-persistence.md](005-full-save-persistence.md) — save shape for resource fields
- [02-skills.md](../features/02-skills.md), [03-tasks.md](../features/03-tasks.md) — combat behavior today
- [architecture.md](../architecture.md) — `yaml` → `lib/battle` → Redux → UI

## Suggested implementation order

1. **Schema** — resource catalog + per-class assignment in YAML; types and loaders.
2. **Sim** — pools, regen/generation, spend gate in skill selection; events + tests.
3. **Character** — derived max/current; fight entry reset rules.
4. **Skills content** — costs on a handful of skills per pilot class.
5. **HUD** — resource bar(s) on battle page.
6. **Persistence** — wire into plan 005 when character save lands.

## Out of scope (this plan)

- Player-controlled skill activation (still idle rotation).
- PvP-specific resource rules.
- Full WoW-style dual resources on every class day one.
- Replacing cooldown/GCD systems.
- **Combat consumables** (food, MP potions, auto-use, death) — [009-combat-consumables-and-death.md](009-combat-consumables-and-death.md) builds on this plan.

## Why change

Resource costs add rotation depth beyond timers and make **class identity** matter in combat. Doing it as **per-class config** avoids painting everything into a single mana bar and keeps room for rage, energy, and future types without another rewrite.