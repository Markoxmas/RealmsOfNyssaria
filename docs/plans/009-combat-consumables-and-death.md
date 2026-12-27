# 009 — Combat consumables (food, potions) and death / resurrection

**Status:** Not implemented — **depends on [006-class-combat-resources.md](006-class-combat-resources.md)** (pools, regen, and HUD for class resources must exist before resource potions and “restore MP” semantics are meaningful).

## Problem (today)

- Combat has **no consumables**: healing and recovery come only from **bloodsuck**, **buffs**, and natural **HP** on the character sheet — nothing is equipped for fights and nothing is consumed from inventory during sim playback.
- There is **no class resource bar** yet (plan 006), so **mana / rage / energy potions** have nowhere to restore.
- **Death** ends the current fight chain: if `character.hp <= 0` before the kill quota is met, simulation sets **`outcome: monsterWon`** and **stops** the task (`simulateBattleTask`, dungeon/boss paths). There is **no resurrection timer**, no retry on the same task, and no policy for queue time, loot, or EXP already granted.
- Items are not modeled as **combat consumables** (food vs resource potion vs buff potion) in YAML; inventory is not bound to **battle auto-use slots**.

## Direction (target)

Add **config-defined consumable items**, **player-assigned battle slots** (food, class-resource potion, optional buff potion), **automatic use rules** during battle sim (e.g. food below HP %), inventory **stock consumption**, and a clear **on-death** flow (likely **resurrection delay** then resume or fail the task — **to be decided**).

### Prerequisite

Ship **006** first: resource ids per class, current/max in fight, regen/generation, skill costs, battle events, and HUD bars. Consumables that restore **`mana`** (or whatever id the mage uses) reference those ids in config — aligned with [007-config-driven-classes-and-subclasses.md](007-config-driven-classes-and-subclasses.md) when class catalog lands.

### Consumable kinds (config)

Extend items (e.g. in `items.yaml` / equipment-adjacent schema — **exact file to be decided**) with a **`consumable`** (or `battleConsumable`) profile:

| Kind | Role in fight | Example use |
| --- | --- | --- |
| **Food / healing** | Restore **HP** (flat or % max) when auto-use triggers | Eat when HP &lt; 50% |
| **Resource potion** | Restore **one class combat resource** by `resourceId` + amount or % max | MP potion when mana &lt; 30% |
| **Buff potion** | Apply a **short combat buff** (stats from same shape as skill buffs or a dedicated consumable effect list) | +10% ATK for 30s; may be on-use only when player enables slot |

Fields (**illustrative**):

```yaml
# item entry (conceptual)
id: hearty-rations
consumable:
  kind: heal
  healAmount: 500        # or healPercentMax: 0.25
  cooldownMs: 1000     # optional anti-spam between auto-uses
  combatOnly: true

id: minor-mana-potion
consumable:
  kind: resource
  resourceId: mana
  restoreAmount: 200
```

Buff potions may reference **`effectSkillId`** (reuse buff application in sim) or inline **`statBonuses` + `durationMs`** — **to be decided**.

Shops, gathers, and crafts can produce consumables like any other item.

### Battle slots (player loadout)

Separate from the **five skill loadout** — dedicated **consumable bar** stored on character or skills slice (**to be decided**), persisted with save (005):

| Slot | Typical content | Auto-use |
| --- | --- | --- |
| **Food** | One food item id (stack count from inventory) | Yes — when HP ≤ **threshold %** (player setting) |
| **Resource potion** | Potion for the character’s **primary spend resource** (or any resource the class has — **to be decided**) | Yes — when that resource ≤ **threshold %** |
| **Buff potion** (optional v1) | One buff consumable | **Manual** vs auto at fight start vs auto when off cooldown — **to be decided** |

**UI surfaces:**

- **Character** or **Skills** page: assign items to slots, set **HP %** and **resource %** sliders (defaults e.g. 50% / 30%).
- **Battle view**: show slot icons, remaining stack count, last-use flash; optional cooldown overlay.
- **Inventory**: only items with `consumable` profile eligible for each slot type.

**Offline / queue:** auto-use must run inside **the same deterministic battle sim** as skills (seeded RNG); reconcile after gear change must not desync consumable timing without a documented policy.

### Auto-use logic (simulation)

On each sim tick or after damage/events (**timing to be decided** to match playback):

1. If **food** slot filled, inventory count &gt; 0, HP/max HP ≤ player **foodThreshold**, and cooldown ready → consume **1** from inventory, heal, emit **BattleEvent** (`consumableUsed` or reuse heal event kind).
2. If **resource potion** slot filled, same for **resourceCurrent/resourceMax** ≤ **resourceThreshold**.
3. **Buff potion:** apply per slot rules (once per fight, on threshold, etc.).

Cap **uses per fight** or per task optional in item config to prevent infinite sustain.

Consumable use should **not** violate GCD unless design says otherwise — **to be decided** (often instant off-GCD like WoW potions).

### Death and resurrection

**Today:** HP hits 0 → **`monsterWon`** → task sim **ends early**; remaining kills not simulated.

**Target (product decisions captured as options):**

| Approach | Behavior |
| --- | --- |
| **A — Resurrect and continue** | On death: pause fight, add **resurrection duration** (e.g. 30s real/task time), restore HP/resources to % (config or food-like), **same monster** with current HP or full — **to be decided**, then resume sim until quota or next death. |
| **B — Fail task** | Death **fails** the battle/dungeon/boss task; user keeps **grantedKills** loot/EXP so far; must re-queue. Resurrection only affects **live watch** UX — **unlikely** for idle game. |
| **C — Hybrid** | First death per task triggers resurrect timer; second death fails task. |

**Default direction for idle queue:** **A** or **C** so unattended farming is not punished by a single bad RNG streak without consumables.

**Resurrection timer:**

- Extends task **`endsAt`** (or inserts sub-phase in event timeline) so Tasks countdown reflects downtime.
- Battle HUD shows “Resurrecting…” with timer.
- **Deterministic estimate:** include average deaths × resurrect time in combat **Est.** when consumables insufficient — **hard**; v1 may ignore death in Est. until data exists.

**Dungeon / boss:** death mid-chain — fail whole dungeon vs resurrect at checkpoint — **to be decided** (boss may stay **fail run** for difficulty).

**Queue interaction:** death during task does **not** cancel downstream travel; reconciling stats mid-task must preserve **consumables used** and **death count** in task state.

### Inventory and economy

- Consumption decrements **inventory stacks** at use time in sim; persisted inventory updates when kills grant loot or on task flush (match existing gather/combat grant timing).
- Running out of food mid-task: no auto-heal → death flow applies.
- **Cannot start** task without required consumables — **to be decided** (warn only vs block queue).

### Battle events, tests, reconcile

- New or extended **event kinds** for consumable use and resurrection phases.
- **`reconcileCombatTasks`**: re-sim from checkpoint with **same consumable settings**; **to be decided** whether inventory snapshots at task start lock potion counts for the whole task estimate.
- Vitest: auto-food at threshold, MP potion restores resource, death → resurrect → extra kill, out-of-stock → death.

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Death policy | Continue vs fail task; dungeon/boss exceptions |
| Resurrect duration | Flat seconds vs scales with level |
| HP/resource on rez | % max vs full |
| Buff potion slot in v1 | Ship with food + resource only? |
| Threshold UI | Global vs per-slot |
| Task-start inventory lock | Estimate stability vs live restocking mid-queue |
| Warrior “rage potion” | Same schema as MP; generation + restore coexist |

## Suggested implementation order

1. **006** — class combat resources (blocker).
2. **Item schema** — consumable kinds in YAML + validation.
3. **Redux** — consumable slots + threshold settings; persist.
4. **Sim** — food and resource auto-use hooks in `runBattleSimulation` / battle loop; events; inventory decrement.
5. **Death / resurrection** — timeline phase + task end rules; dungeon/boss policy.
6. **HUD + Character/Skills UI** — slots, sliders, battle icons.
7. **Buff potions** — if not in step 4.
8. **Est. / reconcile** — document limitations; iterate.

## Related docs

- [006-class-combat-resources.md](006-class-combat-resources.md) — **required first**
- [005-full-save-persistence.md](005-full-save-persistence.md) — slots, thresholds, inventory
- [01-character.md](../features/01-character.md), [02-skills.md](../features/02-skills.md), [03-tasks.md](../features/03-tasks.md), [05-inventory.md](../features/05-inventory.md)
- [008-goal-based-queue-tasks.md](008-goal-based-queue-tasks.md) — long fights benefit from sustain goals

## Out of scope (first delivery)

- Player-click potion during fight (still idle rotation unless buff slot needs it later).
- Non-combat food buffs (out-of-combat regen aura).
- Crafting **empty vial** return.
- Monster use of potions.

## Why change

**Sustain** turns gear and inventory into combat choices, makes **class resources** (006) tactically relevant, and gives **death** a defined idle-game answer instead of silently ending tasks at `monsterWon`. Auto-use thresholds keep the game hands-free while still rewarding preparation (stock food and potions before long queue runs).