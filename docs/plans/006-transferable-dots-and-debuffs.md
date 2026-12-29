# 006 — Transferable DoTs and debuffs across monster kills

**Status:** Not implemented

## Problem (today)

- **Multi-kill tasks** (battle queue with `amount > 1`, dungeons, boss repeats) run a chain of `simulateBattle` calls per monster ([`simulateBattleTask`](../../src/lib/battle/simulateBattleTask.ts)).
- **Between kills**, the sim carries **`characterSkillState`**: cooldowns, GCD, and **self-buffs** on the player ([`BattleSkillRuntimeState`](../../src/types/battle/battleSkillRuntimeState.ts), [`snapshotBattleSkillRuntimeState`](../../src/lib/battle/snapshotBattleSkillRuntimeState.ts)).
- **Enemy DoTs** live in a per-fight `ActiveBattleDot[]` array. When the monster dies, code **clears all dots** and drops **monster-targeted buffs** ([`resolveBattleSimulationStep`](../../src/lib/battle/resolveBattleSimulationStep.ts), [`dropMonsterTargetedBattleBuffs`](../../src/lib/battle/dropMonsterTargetedBattleBuffs.ts)).
- The next fight starts with **no DoTs** on the new monster; the AI **re-casts** curse/DoT skills first ([test: “reapplies an enemy debuff on the next monster”](../../test/lib/battle/simulateBattleBuffs.test.ts)). Affliction-style specs waste globals re-applying everything.
- There is **no YAML flag** on skills to opt into WoW-like **transfer** (same remaining duration / tick schedule on the next target).
- **Playback / resume** rebuilds in-fight dots from events ([`getActiveBattleDotsFromEvents`](../../src/lib/battle/getActiveBattleDotsFromEvents.ts)); between fights, dots are always absent unless mid-fight resume.

## Direction (target)

Add a **per-skill config flag** (default `false`) so authors enable transfer only where intended:

```yaml
# skills.yaml (illustrative)
- id: affliction-curse
  skillType: dot
  # …
  transferToNextTarget: true

- id: curse-of-weakness
  skillType: buff
  affected: enemy
  # …
  transferToNextTarget: true
```

**Naming** (`transferToNextTarget`, `persistAcrossKills`, …) — pick one in implementation; doc uses **`transferToNextTarget`**.

### Behavior when `transferToNextTarget: true`

| Skill kind | On monster death (character won) |
| --- | --- |
| **`dot`** | Do **not** remove that skill’s `ActiveBattleDot` entries from the carry buffer; **clone** remaining duration and **next tick index** onto the **next** monster at fight start (same sim clock). |
| **`buff`** with `affected: enemy` | Same as transferable debuff auras: keep `ActiveBattleBuff` with `target: monster` in a carry buffer instead of `dropMonsterTargetedBattleBuffs` for flagged skills only. |

| Skill kind | Default (`false` or omitted) |
| --- | --- |
| All others | Today’s behavior: dots cleared; monster debuffs dropped at kill. |

**WoW-like expectations to match:**

- **Remaining time** and **tick schedule** preserved (no full refresh unless the player reapplies on the new target).
- **Per-skill** opt-in: Ignite can stay non-transferable; a warlock curse transfers.
- **Same monster id or different** — transfer is about the **queue chain**, not dungeon boss phases (**boss multi-phase** out of scope unless same task chains kills).
- **Player death** (`monsterWon`) — carried effects discarded (or frozen — **to be decided**; default discard).

**Self dots / self buffs** — unchanged; self buffs already persist via `activeBuffs`.

### Runtime / sim changes

1. **`snapshotBattleSkillRuntimeState`** (or parallel field on `BattleSkillRuntimeState`) — add optional **`transferableDots`** / **`transferableMonsterBuffs`** still active at `endedAt`, filtered by skill config.
2. **`simulateBattleTask` / `simulateDungeonTask`** — after each win, pass carried effects into the next `simulateBattle({ activeDots, activeBuffs, … })` (today only `characterSkillState` is passed).
3. **`runBattleSimulation` start** — merge carried transferable dots/buffs onto fresh monster HP; reschedule dot ticks from `nowMs = startedAt`.
4. **On kill inside a fight** — replace `args.dots.length = 0` with **remove only non-transferable** dots; call **`dropMonsterTargetedBattleBuffs`** variant that respects the flag.
5. **`getActiveBattleDotsFromEvents` / `getActiveBattleBuffsFromEvents`** — when rebuilding playback across **`isBetweenBattles`**, restore transferable effects if events + config say they should exist at `nowMs` (**to be decided**: encode `kill` events with carry snapshot vs re-derive from last fight end state).
6. **`resumeBattleTaskSimulation` / dungeon resume** — align `isBetweenBattles` dot restoration with transferable flag (today dots are `undefined` between battles).
7. **Combat queue reconcile** — fingerprint must include transferable carry state if it affects sim output ([`getBattleCombatProfileFingerprint`](../../src/lib/battle/getBattleCombatProfileFingerprint.ts) if needed).

### Config and types

- Extend **`DotSkill`** and **`BuffSkill`** in [`skill.ts`](../../src/types/skills/skill.ts) with optional `transferToNextTarget?: boolean` (default false).
- Parse in [`parseSkillsConfig`](../../src/lib/skills/parseSkillsConfig.ts); Vitest invalid combinations (e.g. `transferToNextTarget` on `affected: self` buff → reject or ignore with warning).
- Document in [`skills.yaml`](../../src/config/default/yaml/skills.yaml) header comments.
- **Procs** (`onUseTriggers` → dot/buff): inherited from proc skill definition.

### UI / playback

- Battle page: transferred debuffs show on the **new** monster’s status row when the next fight begins (existing DoT/buff UI).
- Optional event kind **`dotTransferred`** / copy on kill event for floating text — **stretch**; not required for v1 if state is correct.

### Content

- Add or tag at least one **affliction-style** dot + enemy debuff with `transferToNextTarget: true` for dark mage / warlock testing when subclass content exists.
- Existing skills (`ignite`, `rend`, `curse-of-weakness`) stay **false** unless designers want global behavior change.

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `skills.yaml` + parser | `transferToNextTarget` flag |
| `src/lib/battle/` | Carry buffer, kill handling, task chaining, event replay |
| Types | `BattleSkillRuntimeState`, maybe `BattleResult` carry fields |
| Tests | Multi-kill sim: no re-cast wasted on transferable curse; non-flagged dot still clears |
| Docs | `docs/features/03-tasks.md` or combat feature; skills YAML comments |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Flag name | `transferToNextTarget` vs `persistAcrossKills` |
| Buff vs dot only | v1 both, or dots only first |
| Max carried slots | Unlimited vs same refresh rules as on one target |
| Dungeon | Transfer between fights in one dungeon task — **yes** by default |
| Boss task | Single kill today; no change until multi-kill boss |
| Refresh on reapply | Transfer does not change refresh rules mid-fight |

## Suggested implementation order

1. **Types + YAML** — flag on dot and enemy buff; parser tests.
2. **Single-fight** — filter dot clear on death; helper `partitionTransferableDots`.
3. **Multi-kill task sim** — snapshot/carry into next `simulateBattle`; Vitest affliction rotation (2 kills, second kill starts with dots ticking).
4. **Debuff buffs** — mirror for `ActiveBattleBuff` + update buff replay helper.
5. **Resume / playback** — between-battle reconstruction; reconcile tests.
6. **Content + docs** — one transferable kit; feature doc bullet.

## Related docs

- [03-tasks.md](../features/03-tasks.md) — multi-kill battle tasks, reconcile
- [skills.yaml](../../src/config/default/yaml/skills.yaml) — DoT and buff skills
- [history/097-dot_combat_skills.md](../history/097-dot_combat_skills.md) — shipped DoTs
- [005-secondary-stats-and-rating-curves.md](005-secondary-stats-and-rating-curves.md) — debuff stats on monsters
- [009-combat-death-and-resurrection.md](009-combat-death-and-resurrection.md) — death mid-chain

## Why change

Without transfer, **DoT specs** scale poorly on long grind queues. A **single YAML boolean** lets affliction-style kits feel correct (curses slide to the next pack) while leaving burst DoTs as today’s per-target refreshes.