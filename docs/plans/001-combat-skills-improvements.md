# 001 — Combat skills improvements

**Status:** Not implemented

## Problem (today)

- **Combat skills work** — YAML definitions, five-slot loadout, battle sim (`casting-spell`, `physical-attack`, `dot`, `channeling-spell`, `buff`), queue/reconcile, and battle HUD shipped (see [history/](../history/) from ~096–100).
- **Gaps for a complete skill loop:**
  - **Book of Knowledge** has no **Skills** tab; players cannot browse skill details alongside monsters, items, and professions.
  - **Loadout** lives only in Redux for the session; a reload resets slots to defaults ([02-skills.md](../features/02-skills.md)).
  - Skills are **cooldown-only** — no **mana** (or other resource) cost or regen during fights.
  - Effects are **explicit** per skill (e.g. a DoT skill applies a DoT). There is no **chance-on-use** to apply a secondary effect (bleed, poison DoT, weaken debuff) when a cast or physical skill lands.

## Direction (target)

Build on the existing skill engine with **persistence**, **resources**, **discovery UI**, and **proc triggers** — still config-driven (YAML), still idle rotation for queued fights.

### Book of Knowledge — Skills tab

- Add a **Skills** tab to the Book of Knowledge (list + detail, same patterns as Monsters / Items).
- Entries sourced from **`skills.yaml`** (via existing loaders), showing name, icon, type, timing, damage/buff details, and class restrictions when present.
- Cross-links where useful (e.g. monsters that reference a skill in `monsters.yaml`, quests if added later).
- Unlock rules (**to be decided**): all skills visible in v1 vs gated by class/level/knowledge flags.

### Persist loadout across reload

- Save the character’s **five-slot skill loadout** with other persisted game state (same mechanism as inventory / character — Redux persist + migrate if needed).
- Validate on load: drop unknown skill ids, dedupe, pad to five slots with empties.
- Combat tasks already re-simulate when the loadout changes; persistence should not fight in-progress tasks beyond existing reconcile rules.

### Mana (resource cost)

- Introduce a **mana pool** on the character for combat (max mana, current mana at fight start / regen — **to be decided**).
- Each skill in YAML may declare **`manaCost`** (0 allowed). Simulator refuses to start a skill when mana is insufficient; rotation tries the next slot.
- Emit events or extend `BattleEvent` so playback can show mana changes if we add a battle HUD meter (**to be decided**).
- Scope v1 slice: **mana only** (not energy/rage per class) unless we explicitly expand in the same plan.

### Chance-triggered secondary effects (“procs”)

- Allow **primary** skills (at least **casting-spell** and **physical-attack**; extend to others if needed) to define optional **on-hit / on-cast triggers** in config, for example:
  - **Chance** — probability in `[0, 1]` per successful use (or per damage event — **to be decided**).
  - **Effect** — apply another skill’s outcome without putting that skill in the loadout: typically a **dot** (bleed), **buff/debuff**, or short **debuff** defined by **skill id** reference.
- Rules to nail down before implementation:

| Topic | Notes |
| --- | --- |
| Trigger timing | On cast complete, on damage dealt, or on basic-attack proxy |
| Target | Same target as parent hit; self-buffs from procs rare but possible |
| Stacking | Respect existing DoT/buff “do not refresh while active” rules unless proc skills define override |
| RNG | Same seeded RNG as battle sim for deterministic queue estimates vs live playback |
| Monster skills | Procs on monster `crushing-blow` etc. use same schema |

- Simulation records proc applies in the **event timeline** (new event kind or reuse `buffApply` / DoT apply with `sourceSkillId` / `triggeredBySkillId` — **to be decided**).
- Battle HUD may show proc-applied DoTs/debuffs like any other active effect.

## Related docs

- [02-skills.md](../features/02-skills.md) — loadout, combat behavior today
- [09-book-of-knowledge.md](../features/09-book-of-knowledge.md) — tab patterns
- [03-tasks.md](../features/03-tasks.md) — queue, battle view, cancel/reconcile
- [architecture.md](../architecture.md) — layers (`yaml` → `lib/` → Redux → UI)

## Suggested implementation order

1. **Loadout persistence** — small, unblocks players immediately.
2. **Book of Knowledge Skills tab** — mostly UI + read-only config.
3. **Mana** — character stat + sim gate + YAML field + optional HUD.
4. **Proc triggers** — schema, sim, tests, then content (bleed/debuff skills in YAML).

## Out of scope (this plan)

- Player input mode in battle (still idle rotation).
- PvP, skill trees, hundreds of nodes.
- Full CC suite (stun/silence) unless folded into proc-applied buff ids.
- Replacing the shipped five skill types or rewriting the core sim from scratch.

## Why change

- **BoK + persistence** make skills feel like part of the long-term character, not a dev session toy.
- **Mana** adds rotation depth beyond cooldowns and GCD.
- **Procs** let casters and warriors apply bleeds/debuffs without dedicating a loadout slot to every rider effect.