# 009 — Raids (persistent progress, timed reset)

**Status:** Not implemented

## Problem (today)

- **Dungeons** are a **single queued run**: an ordered monster chain from [`dungeons.yaml`](../../src/config/default/yaml/dungeons.yaml). The player fights through the list in one task; loot is collected when the run completes ([03-tasks.md](../features/03-tasks.md), [history/051](../history/051-added_dungeons.md)). There is **no** saved “which fights in this dungeon are already dead” across days—only progress within the current task (fight index, resurrection segments).
- **Map bosses** are **one encounter** with a **grid-aligned respawn interval** (`respawnInterval` in monsters config; progress in [`bossesSlice`](../../src/features/bosses/bossesSlice.ts)). Each interval allows one credited kill; resets on boundaries from `game.yaml` `scheduling.rootDay`.
- Designers cannot author **long multi-boss gauntlets** where **trash and bosses stay dead** while the player **retries after death**, then the **whole instance resets** on a schedule (weekly reset, 24h, etc.)—without overloading dungeon queue semantics or boss timers.

## Direction (target)

Add **raids**: instances that **look like dungeons** (ordered string of fights—trash, mini-bosses, multiple raid bosses) but behave like a **timed world instance**:

1. **Persistent encounter state** — For the current **reset cycle**, each encounter index (or encounter id) killed stays **dead** until the raid **resets**.
2. **Death is not wipe** — The player may **die and resurrect** (existing combat death flow) and **re-enter** the raid; they **resume** at the next living encounter, not from fight one.
3. **Interval reset** — On a configured **reset interval**, the raid **fully respawns** (all encounters available again). This is **instance-wide**, not per-encounter like map bosses.

Raids are **idle-friendly**: progress is bookmarked; the player chips away across queue sessions until clear or reset.

### Raids vs dungeons vs bosses

| | **Dungeon (today)** | **Map boss (today)** | **Raid (target)** |
| --- | --- | --- | --- |
| **Structure** | Ordered monster chain | Single boss fight | Ordered chain; **multiple bosses** + trash between |
| **Progress** | One task run; fight index in task | N/A (repeatable fight) | **Saved per raid** for current cycle |
| **On player death** | Resurrection segments; same run | Same boss until you win | **Retry**; dead encounters **stay dead** |
| **Respawn** | Re-queue full dungeon | **Per-boss** timer after your kill | **Whole raid** resets on **interval** |
| **Loot timing** | Modal at end of run | On kill (boss loot) | **Per first kill** per encounter per cycle (**TBD** duplicate rules) |

## Player experience (illustrative)

- From a map **place** (like dungeons), player opens **Raid: Sunscar Vault** and sees **progress** (e.g. 3 / 12 fallen, next: Sand Captain).
- Player queues **continue raid** (or **start raid** if never entered this cycle). Travel rules match dungeons/bosses.
- After each **won** encounter, that step is **cleared** for this cycle; rewards grant per design (immediate vs batch — **TBD**).
- On **death**, resurrection runs; player queues again and fights the **same next living** encounter—not earlier clears.
- UI shows **time until reset** (e.g. “Resets in 2d 4h”). When reset fires, progress clears and all encounters are alive again.

## Config shape (illustrative)

**Catalog** — new `raids.yaml` (or extend dungeons with a `kind: raid` — **prefer separate file** for different reset/progress rules):

```yaml
# raids.yaml (illustrative)
raids:
  - id: sunscar-vault
    name: Sunscar Vault
    resetIntervalSeconds: 604800   # 7 days — or calendar rule TBD (daily 00:00 UTC, etc.)
    encounters:
      - monsterId: sand-scorpion
      - monsterId: sand-scorpion
      - monsterId: sand-captain    # mini-boss (same monster ids as today; optional isBoss flag TBD)
      - monsterId: dune-raider
      - monsterId: sunscar-warden  # raid boss
```

- **Encounters** reference existing **`monsters.yaml`** ids (reuse battle sim, portraits, loot tables).
- **Multiple bosses** = multiple encounter rows (optional `role: trash | miniBoss | boss` for UI only).
- **Places** link raid ids on map tiles (mirror `dungeons` on place config).
- **Validation**: every `monsterId` exists; at least one encounter; positive reset interval (or valid cron — **TBD**).

**Reset scheduling** — pick one for v1 and document in YAML:

| Option | Behavior |
| --- | --- |
| **Fixed interval** | `resetIntervalSeconds` from last reset anchor (global or per-raid clock) |
| **Calendar** | e.g. weekly Wednesday 00:00 server — shares shop refresh patterns (**TBD**) |

Align reset display with boss “available at” UX where possible.

## Runtime state

Per **character** (single-player default; account-wide **TBD**):

| State | Purpose | Persistence |
| --- | --- | --- |
| **`raidProgressById`** | For each raid id: `cycleStartedAt` or `cycleId`, `clearedEncounterCount` or `clearedEncounterIds[]`, optional `lastAttemptAt` | Yes |
| **`raidResetAnchors`** (optional global) | Server-agnostic **next reset timestamp** per raid id from config | Derived or stored |

Do **not** store encounter definitions in Redux — load from `raids.yaml`.

**Clear on reset:** when `now >= nextResetAt`, wipe progress for that raid id and bump cycle (loot eligibility resets).

**Mid-cycle join:** first visit sets progress to 0 cleared; no catch-up for others (solo game).

## Tasks & combat

- New task kind **`raid`** (or extend **`dungeon`** with raid flag — **separate kind recommended** so dungeon “one run loot modal” stays simple).
- Queue semantics:
  - **Continue** fights **only the current** encounter (one fight per task segment, like boss), not the whole chain in one sim — **or** one task that stops after one win and auto-completes until player re-queues — **TBD**.
  - Reuse **`simulateBattleTask`** / dungeon fight plumbing per encounter; pass raid id + encounter index.
  - On **win**: dispatch `raidEncounterCleared({ raidId, encounterIndex, … })`; grant loot per monster kill rules.
  - On **death**: existing resurrection; task ends without clearing encounter; **no** rollback of earlier clears.
- **Combat reconcile** ([history/089](../history/089-combat_queue_reconcile.md)): unfinished **raid** tasks should re-sim like battle/dungeon/boss when stats change.
- **Time cap** ([history/138](../history/138-combat_death_resurrection_tasks.md)): single encounter still subject to `maxSingleFightSeconds`.

## Loot & achievements

| Topic | Notes |
| --- | --- |
| **Per encounter** | Typically **one loot roll per clear per cycle** (boss-style), not only at end of chain |
| **Repeat farming** | Within a cycle, cleared fights **cannot** be re-farmed until reset |
| **Achievements** | Possible: “Clear raid X”, “Defeat raid boss Y”; share monster kill ids with existing counters |
| **Quests** | Optional hook: “Clear Sunscar Vault this cycle” — **later** |

## UI

| Surface | Behavior |
| --- | --- |
| **Map place** | Raid section (like Dungeons); list raids at this place |
| **Raid detail** | Encounter list with **cleared / next / locked**; reset countdown |
| **Tasks queue** | `RaidTaskQueueItem` — current encounter name, progress fraction, Est. for **one** fight |
| **Battle page** | Same viewer as dungeon/boss; label raid name + “Encounter 5 of 12” |
| **Book of Knowledge** | Index raids and loot sources (**TBD**) |

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `raids.yaml` + loader | Raid definitions, encounters, reset rules |
| Map place YAML | `raids: [id, …]` on tiles |
| `src/lib/raids/` | Parse config; compute `nextResetAt`; which encounter is active; pure tests |
| `src/features/raids/` | Redux: progress per raid id; reducers on clear + reset tick |
| `src/features/tasks/` | `raidQueued`, raid task sim/resume, persistence |
| `src/lib/battle/` | Per-encounter sim hooks (minimal if reusing battle sim) |
| UI | Place screen, task row, battle labels |
| `docs/features/` | Player-visible raid flows when shipped |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| **One fight per queue task vs multi-fight task** | UX for “chip away” vs task list clutter |
| **Reset clock** | Fixed interval vs calendar; timezone for display |
| **Loot delivery** | Immediate per win vs collect modal at raid clear |
| **Travel** | Required each attempt or “bound” to raid place for cycle |
| **Dungeon duplication** | Whether to share YAML schema with dungeons or keep parallel |
| **Partial clear rewards** | Bonus for full clear before reset |

## Suggested implementation order

1. **Types + `raids.yaml`** — one sample raid, loader, Vitest.
2. **Redux progress + reset** — `raidEncounterCleared`, reset listener (time-based or on load).
3. **Single-encounter raid task** — win advances progress; death does not.
4. **Map place + queue UI** — continue raid, countdown.
5. **Content** — multi-boss chain, one map place.
6. **Reconcile + persistence** — match battle/dungeon/boss patterns.
7. **Docs** — `docs/features/` + update [04-map.md](../features/04-map.md); v1-plans gear/combat mentions if needed.

## Related docs

- [03-tasks.md](../features/03-tasks.md) — queue, dungeon tasks, combat reconcile, death
- [04-map.md](../features/04-map.md) — dungeons and bosses at places
- [history/051-added_dungeons.md](../history/051-added_dungeons.md)
- [history/138-combat_death_resurrection_tasks.md](../history/138-combat_death_resurrection_tasks.md)
- [architecture.md](../architecture.md) — `dungeons.yaml`, `bosses/`, task kinds

## Why change

Dungeons fit **one sitting** clears; bosses fit **repeatable single targets**. Raids fill **long horizontal content**: multi-boss sequences where **partial progress matters**, **failure is expected**, and **scheduled resets** create a recurring season without copying per-boss map timers to every trash pack.