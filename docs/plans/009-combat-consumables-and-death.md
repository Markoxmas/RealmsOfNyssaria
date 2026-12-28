# 009 — Combat death and resurrection

**Status:** Not implemented — **combat consumables** (config, Skills loadout, Settings thresholds, battle auto-use, HUD cooldowns, inventory sync) shipped in [history/114-combat_consumables.md](../history/114-combat_consumables.md). This plan covers **death** only.

## Problem (today)

- **Death** ends the current fight chain: if `character.hp <= 0` before the kill quota is met, simulation sets **`outcome: monsterWon`** and **stops** the task (`simulateBattleTask`, dungeon/boss paths). There is **no resurrection timer**, no retry on the same task, and no policy for queue time, loot, or EXP already granted.
- Players can **sustain** with food and class-resource potions (auto-use from Settings + three consumable slots), but a bad streak without stock still **fails the whole task** instead of an idle-friendly recovery beat.

## Direction (target)

Define a clear **on-death** flow (likely **resurrection delay** then resume or fail the task — **to be decided**) and wire it through battle sim, task queue timing, battle HUD, and combat reconcile.

### Prerequisite (shipped)

- Class **combat resources**, skill costs, and HUD bars — [history/113-class_combat_resources.md](../history/113-class_combat_resources.md).
- **Consumable items** (`consumables.yaml`), **Skills** three-slot loadout, **Settings** HP/resource % thresholds (1–100), battle **auto-use** with per-item **cooldown**, `consumableUse` events, bag sync — [history/114-combat_consumables.md](../history/114-combat_consumables.md); feature docs [11-settings.md](../features/11-settings.md), [02-skills.md](../features/02-skills.md), [03-tasks.md](../features/03-tasks.md).

**Out of scope for this plan (already shipped or deferred):** buff potions, manual click-to-use in fight, task-start “must have food” gates, death in deterministic **Est.** (document when death ships).

### Death and resurrection

**Today:** HP hits 0 → **`monsterWon`** → task sim **ends early**; remaining kills not simulated; **`grantedKills`** / loot rules follow existing cancel vs complete behavior.

**Target (product decisions captured as options):**

| Approach | Behavior |
| --- | --- |
| **A — Resurrect and continue** | On death: pause fight, add **resurrection duration** (e.g. 30s task time), restore HP/resources to % (config or consumable-like defaults) — **to be decided**, **same monster** with current HP or full — **to be decided**, then resume sim until quota or next death. |
| **B — Fail task** | Death **fails** the battle/dungeon/boss task; user keeps **grantedKills** loot/EXP so far; must re-queue. |
| **C — Hybrid** | First death per task triggers resurrect timer; second death fails task. |

**Default direction for idle queue:** **A** or **C** so unattended farming is not punished by a single bad RNG streak when consumables run out.

**Resurrection timer:**

- Extends task **`endsAt`** (or inserts sub-phase in event timeline) so Tasks countdown reflects downtime.
- Battle HUD shows “Resurrecting…” with timer.
- **Deterministic estimate:** may ignore death in Est. until resurrection rates are known.

**Dungeon / boss:** death mid-chain — fail whole dungeon vs resurrect at checkpoint — **to be decided** (boss may stay **fail run** for difficulty).

**Queue interaction:** death during task does **not** cancel downstream travel; reconciling stats mid-task must preserve **consumables used**, **death count**, and resurrection state.

### Battle events, tests, reconcile

- New or extended **event kinds** for death and resurrection phases (alongside existing `consumableUse`).
- **`reconcileCombatTasks`**: re-sim with same consumable snapshot; policy for deaths mid-task — **to be decided**.
- Vitest: death → resurrect → extra kill; second death fails (if hybrid); dungeon/boss policies.

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Death policy | Continue vs fail task; dungeon/boss exceptions |
| Resurrect duration | Flat seconds vs scales with level |
| HP/resource on rez | % max vs full |
| Monster HP on rez | Reset vs keep wounded |
| Est. | Include average deaths × resurrect time or not |

## Suggested implementation order

1. **Product pick** — A / B / C and dungeon/boss rules.
2. **Sim** — death phase in `runBattleSimulation` / multi-kill chaining; task **`endsAt`** extension.
3. **Redux / tasks** — death count, resurrection window on `BattleTask` / dungeon / boss; playback.
4. **HUD + Tasks UI** — resurrect countdown; queue row copy.
5. **Reconcile + tests** — document Est. limitation; Vitest for chosen policy.

## Related docs

- [history/114-combat_consumables.md](../history/114-combat_consumables.md) — shipped consumables and auto-use
- [history/113-class_combat_resources.md](../history/113-class_combat_resources.md) — class resources
- [03-tasks.md](../features/03-tasks.md), [01-character.md](../features/01-character.md)
- [008-goal-based-queue-tasks.md](008-goal-based-queue-tasks.md) — long fights and sustain

## Why change

**Death** needs an idle-game answer beyond **`monsterWon`** and a dead queue row. With consumables in place, the remaining gap is what happens when sustain is not enough — resurrection vs fail should be explicit and testable.