# 007 — Combat queue reconcile on character change

**Status:** Planned (not implemented)

## Problem (today)

**Battle**, **dungeon**, and **boss** tasks are **fully simulated when queued** (`battleQueued`, `dungeonQueued`, `bossQueued` in `tasksSlice`). Each task stores:

- A fixed **`startedAt` / `endsAt`** timeline
- Pre-rolled **`events`** (damage, heals, deaths)
- Snapshotted combat fields on the task (`characterHpAtStart`, `characterTotalHp`, etc.) and a chained **`BattleCharacter`** carried across consecutive combat tasks in one queue action

While a task is **in progress** or **waiting later in the queue**, the **live character** can change in ways that would alter fight length or outcome:

| Change | Updates character combat stats? | Re-simulates tasks? |
| --- | --- | --- |
| Socket / extract gem or enchant on **worn** gear (Upgrade) | Yes | **No** |
| **Equip** / **unequip** on Character | Yes | **No** |
| **Level up** from quest turn-in (`questCompleted` → EXP) | Yes | **No** |
| **Level up** or stat shifts from **battle EXP** (`battleKillsCompleted`) | Yes (often mid-fight) | **No** |
| Gather / craft completing (no combat stat change) | — | N/A |

`BattleCharacterSync` continues to play the **old** event stream and sync HP from that timeline. The Character page can show **higher ATK/DEF/max HP** while the queue still ends at the **original** time. That mismatch is a **product bug** (misleading ETA and power fantasy) and can desync **HP/max HP** between sheet and fight.

Gather and craft tasks are **not** affected unless we later tie their speed to combat stats (not today).

## Goal

When **battle-relevant** character state changes, **reconcile** active and **not-yet-started** combat tasks so queue **ETAs**, **playback**, and **rewards already granted** stay consistent with the **current** character—without double-granting kills/loot or enabling free RNG rerolls (see [003](003-stochastic-task-time-estimation.md)).

## Non-goals (for first slice)

- Changing gather/craft duration when only combat stats change
- Re-simulating **completed** tasks or rewriting **already granted** `grantedKills` / inventory rewards
- Combat **skills** ([005](005-combat-skills-system.md))—design hooks only; implement after skills exist
- **Travel** tasks ([002](002-map-travel-between-locations.md))—separate rules when travel ships

## Triggers (candidate events)

Emit one domain event or run one reconciler after any of these **if** battle-relevant stats changed (compare a hash or snapshot of `characterToBattleCharacter` + level):

- `equipmentEquipped` / `equipmentUnequipped`
- `equipmentGemInserted` / `equipmentGemExtracted` / `equipmentEnchanted` / `equipmentEnchantmentExtracted` when `location.kind === 'equipped'`
- `questCompleted` (and any other non-battle EXP sources that level up)
- `battleKillsCompleted` **after** level-up is applied in `characterSlice` (level mid-queue is common)

Optional later: config/base stat changes, buffs from skills, temporary effects.

**Debounce:** multiple equipment swaps in one UX flow should reconcile **once** per tick or after the last action in a batch.

## Reconcile rules (to implement)

### Which tasks

All **unfinished** `battle` | `dungeon` | `boss` items in `tasks.items`, ordered by `startedAt`:

1. **In progress** (`startedAt <= now < endsAt`) — re-simulate **remaining** work from **now**
2. **Future** (`now < startedAt`) — re-simulate full task with updated starting character state from the chain
3. **Past** (`now >= endsAt`) — leave as-is for sync/grants; only adjust if still has `grantedKills < amount` edge cases (should be rare)

### Preserve progress

- **`grantedKills`** and loot already dispatched via `battleKillsCompleted` / `battleLootCollected` must **not** be rolled back or duplicated.
- Remaining kill count = `amount - grantedKills` (and collect-until logic must respect **inventory already gained** toward goal).
- **Starting HP** for the remaining simulation:
  - In-progress task: HP at **`nowMs`** from current `events` (via `getBattleViewState` / dungeon equivalent), not full heal unless design says otherwise.
  - **Max HP** changes (level up, STA gear): define policy—**recommended:** scale current HP proportionally or clamp to new max; document choice in feature docs.
- **RNG policy:** re-simulation uses **new** random rolls for **future** segments only (not reproducible from old seed). Document that mid-queue gear change **changes** fight RNG for the remainder (acceptable; distinct from cancel-reroll exploit in [003](003-stochastic-task-time-estimation.md) if cancel costs time/progress).

### Queue timing

- Recompute **`endsAt`** for the reconciled task and **shift** all following tasks’ `startedAt`/`endsAt` by the delta (same pattern as `getTaskQueueEndsAt` chaining at queue time).
- UI completion times (`formatTaskCompletionTime`) should update automatically from new `endsAt`.

### Chained combat tasks

When the player queues several fights in one action, later tasks used **`characterAtEnd`** from the prior simulation. After reconcile, re-walk the combat tail of the queue and re-simulate each task with the updated chained `BattleCharacter` so order and HP carry-forward stay valid.

## Architecture sketch

| Layer | Responsibility |
| --- | --- |
| `src/lib/battle/` | `buildBattleCharacterSnapshot(character) → BattleCharacter`; helper to slice “remaining” fight params from a task + `nowMs` |
| `src/lib/tasks/` | `reconcileCombatTasksAfterCharacterChange({ tasks, character, nowMs }) → TaskItem[]` (pure); uses existing `simulateBattleTask`, `simulateDungeonTask`, boss sim |
| `src/features/tasks/` | Listener or `extraReducer` on a single `character/combatProfileChanged` action **or** middleware after listed actions; dispatches task list replace / `combatTasksReconciled` |
| `src/features/character/` | Optionally emit combat profile snapshot on stat-changing reducers (avoid tasks importing character internals ad hoc) |
| Tests | Mirror `test/lib/tasks/` + slice tests: equip mid-queue shortens remaining time; level-up during fight; no double `grantedKills`; queue shift |

Keep reconciliation **pure in `lib/`**; Redux applies the returned task array.

## Relation to other plans

- **[003 — Stochastic task estimation](003-stochastic-task-time-estimation.md):** Reconcile is **not** a preview reroll; it applies **after** committed progress. Still avoid UI that re-simulates on every hover before Start. Long-term, if tasks move to live simulation (003 Option A), reconcile may become “update forward sim” instead of patch `events`.
- **Task cancel** (see [02-tasks.md](../features/02-tasks.md)): Cancel truncates at `nowMs`; reconcile **replaces future timeline** while keeping granted progress. Shared need: consistent “state at time T” from events.
- **[005 — Skills](005-combat-skills-system.md):** Skill loadout changes should use the same trigger list.

## Open decisions

1. **Mid-fight level-up:** instant full heal vs keep event HP vs % of new max?
2. **Weaker after unequip:** allow `endsAt` to move **later** (slower kills) or cap punishment?
3. **Collect-until:** when remaining kills re-simulated, drop RNG resets—acceptable?
4. **Boss respawn tasks:** same reconcile as normal battle?
5. **Performance:** many queued dungeons × re-sim on every gem—acceptable or throttle?

## Verification (acceptance)

- Equip stronger weapon with active battle → remaining time **decreases** (or kill count completes sooner at same clock).
- Unequip mid-queue → subsequent tasks use weaker stats; ETAs update.
- Gem socket on worn gear during fight → character ATK and queue ETA align with new DPS.
- Quest turn-in levels up with empty combat queue → no task errors; with **queued** combat, unstarted tasks re-sim.
- No duplicate EXP/loot vs `grantedKills` after reconcile.
- `npm test` covers lib reconcile + at least one slice integration path.

## Implementation order (suggested)

1. Snapshot helper + detect “combat profile changed” in tests.
2. Pure reconcile for a **single** in-progress `battle` task (remaining kills only).
3. Extend to future tasks + queue time shift.
4. Dungeons and bosses; collect-until.
5. Wire Redux listener; update [docs/features/02-tasks.md](../features/02-tasks.md) (or battle feature doc) when behavior is player-visible.