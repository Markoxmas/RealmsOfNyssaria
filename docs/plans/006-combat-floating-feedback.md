# 006 — Combat floating feedback (MMORPG-style)

**Status:** Planned (not implemented)

## Problem (today)

- The **battle view** (`/tasks/:taskId/battle`) plays back pre-simulated **`BattleEvent`** timelines and updates **HP bars** (and EXP) in real time.
- There is **no floating combat text**: incoming/outgoing **damage**, **heals**, **blocks**, or **critical hits** are not shown as numbers on screen.
- **Crits** and normal hits look the same visually aside from implicit HP bar movement—weak **game feel** compared to MMORPGs where hits read instantly.
- Event data already includes **`damage`**, **`heal`**, **`isCrit`**, **`isBlocked`**, and **`attacker`**—enough to drive feedback without changing sim outcomes.

## Direction (target)

Add **floating combat numbers and light hit feedback** during battle playback, styled like classic MMORPGs.

### What to show (per event or tick)

| Kind | Typical presentation (TBD polish) |
| --- | --- |
| Damage to **monster** (player hit) | Number rising near enemy; color by damage type later if skills add types |
| Damage to **character** (taken) | Number on player side; distinct color so “you got hit” is obvious |
| **Critical** strike | **Larger** type, different color (e.g. gold/orange), optional brief scale pop |
| **Blocked** hit | “Blocked” or reduced number / different style when `isBlocked` |
| **Heal** (e.g. bloodsuck) | Green (or dedicated heal color), optionally prefixed `+` |
| **Miss / dodge** | If sim adds them later—dedicated text (not in events today) |

Future **skill** events from [005 — Combat skills system](005-combat-skills-system.md) should reuse the same pipeline (buff applied, DoT tick, channel tick).

### Playback rules

- Spawn feedback when the battle clock **crosses** each event’s **`at`** timestamp (same clock as HP interpolation in `getBattleViewState` / dungeon equivalent).
- Avoid duplicate pops when scrubbing or frame drops—**one pop per event** (track last shown event index or id).
- Numbers **float upward** (or arc slightly) and **fade out** over ~0.8–1.5s; stack or slight horizontal jitter when many hits land close together (**to be decided**).
- Optional subtle **screen flash** or combatant **shake** on big crits or heavy hits—keep restrained for idle-game tone (**to be decided**).

### UI architecture

- **`CombatFloatingText`** (or layer on `BattlePage`) — absolute overlay above combatants; does not drive game logic.
- Pure helpers in **`src/lib/battle/`** map `BattleEvent` → display payload (amount, kind, crit, blocked, attacker side).
- Respect **reduced motion** (`prefers-reduced-motion`): shorter motion or static numbers only.

### Scope

- **In scope:** battle, dungeon, and boss **watch** mode on the battle page.
- **Out of scope for first slice:** 3D, particle spam, sound (can follow later), floating text on queue list or map.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| Positioning | Anchor to fixed slots vs approximate “portrait” zones for character/monster |
| Dungeon fights | Reset float layer per `battleIndex` when monster swaps |
| Accessibility | Color + size + label for crit/block; not color-only |
| Performance | Cap concurrent floats; pool DOM nodes if needed |

## Related plans

- [005 — Combat skills system](005-combat-skills-system.md) — more event types for floats (casts, DoT, buff names).

## Out of scope for first delivery (this plan)

- Implementing components and wiring in `BattlePage`.
- Changing battle simulation or event schema (unless a field is missing for a desired message).

## Why change

- Makes combat **readable and satisfying** when watching fights—crits and heals feel meaningful.
- Uses existing **event playback**; mostly presentation layer.
- Sets a pattern for richer combat once **skills** land.