# 008 — Goal-based queue tasks (stop when, not only “do N”)

**Status:** Not implemented

## Problem (today)

- Most queue entries are **fixed counts**: battle tasks use a chosen **kill count**; gather and craft tasks use a chosen **unit count**. The player decides the number up front; the task always runs that many actions unless **canceled**.
- **Quest-driven battles** already support **collect until** a quest item reaches a goal (`collectGoal` / `collectUntil` in battle sim and task UI). That logic is **quest-only**, not available when queueing from the map for personal goals.
- **Gather** has no “keep gathering until I have **X** of item **Y** in inventory” (only “gather **N** times at this node”).
- There is no **stop when character level ≥ L**, **stop when gold ≥ G**, or **stop when inventory satisfies a recipe / shopping list**.
- **Shopping** is immediate on the shop page; there is no **queued plan** such as “travel to Palm Village shop → buy iron ore × 20” as one intent the action queue executes.
- **Time estimates** assume a known workload. Open-ended goals (“until level 5”) need a clear **Est.** story when duration is uncertain.

## Direction (target)

Let players define **tasks by outcome** (goals / stop conditions), not only by repetition count. The global queue still runs **atomic task kinds** (travel, gather, battle, craft, shop buy — **exact shop task shape to be decided**), but creation flows express **what success looks like** and the runtime **ends early** when the goal is met (or queues follow-up legs automatically).

### Stop-condition families (illustrative)

| Goal type | Example | Typical activity | Notes |
| --- | --- | --- | --- |
| **Fixed count** (today) | Kill 50 monkeys | Battle | Keep as the simple default. |
| **Inventory item total** | Until **50× palm log** in bags | Gather and/or battle drops | Baseline inventory at queue time; progress = current − baseline (same idea as quest `collectGoal`). |
| **Inventory item net gain** | Until **+20** iron ore vs start | Gather, battle, craft output | Variant of item total; **to be decided** vs one canonical “target count in inventory”. |
| **Character level** | Until **level 10** | Battle (EXP/kills), maybe quests | Sim must account for level-ups mid-task; may re-sim like today. **Est.** uses expected kills/EXP curve. |
| **Gold total** | Until **10,000 gold** | Battle loot, gather sells (if selling exists), or composite | Requires gold source in scope; selling at vendor may be a separate feature. |
| **Craft / recipe ready** | Until materials exist to craft **X** | Gather + craft chain | May expand into multi-step **plans** (see below). |
| **Buy at shop** | Travel + purchase **item × qty** at **place** | Travel + shop | Composite: insert travel if needed, then a **shop purchase** step (or auto-buy when travel completes and gold suffices). |
| **Quest assignment** (today) | Partially via quest queue helper | Mixed | Align new UX with `createTaskFromQuestAssignment` so quests are one entry path, not a separate ruleset. |

Goals may be **combined** (“farm tokens until 10 **or** level 5, whichever first”) — **out of scope for first delivery** unless product insists; start with **one primary stop condition** per task.

### What already exists (build on, don’t rewrite)

- Battle **collect until item** simulation (`collectUntil` in `simulateBattleTask`, `collectGoal` on `BattleTask`, progress in `BattleTaskQueueItem`).
- Quest helper that queues gather/craft/battle with remaining assignment amounts and battle collect goals (`createTaskFromQuestAssignment`).
- Travel insertion before off-location activities; cancel/rebuild rules for map chains ([03-tasks.md](../features/03-tasks.md)).
- Combat **reconcile** when stats change mid-queue.

First implementation should **generalize** collect-until and fixed-count behind a shared **task goal** model, then add **level** and **gold** stop checks in the same completion hook.

### Task goal model (runtime)

Conceptual fields on queueable work (**to be refined in types**):

- **`goalKind`**: `fixedActions` | `inventoryItem` | `characterLevel` | `goldTotal` | `shopPurchase` | …
- **`goal`**: kind-specific payload (item id + target count, level threshold, gold threshold, shop id + offer slot + qty).
- **`baseline`**: inventory/gold/level at **queue time** for delta-based progress.
- **`maxCap`** (optional): safety ceiling (e.g. max 999 kills) so sim and UI never run unbounded if drop rate is 0 or EXP curve stalls.

**Completion:** after each unit (gather tick, kill, craft unit, purchase), re-evaluate goal; if met, mark task **finished** early, grant rewards per existing rules, trim unused scheduled time, and **reschedule** downstream queue items.

**Cancellation:** unchanged — keep rewards so far; partial progress on current unit lost.

### Composite and multi-step intents

Some goals are not a single activity:

| Player intent | Queue behavior (conceptual) |
| --- | --- |
| Buy item at distant shop | **Travel** (if needed) → **shop buy task** (or scripted buy at end of travel) |
| Get 50 logs for a recipe | **Gather until 50** at chosen node, or battle if logs drop from monsters |
| Level to 10 at Monkey Hut | **Battle until level 10** at chosen monster (one location) |

**Planner / recipe** layer (**optional v2**): one “macro” row in UI that expands to multiple atomic tasks when queued, vs a single task type that internally chains — **to be decided** (macro keeps Tasks list honest; internal chain is simpler for travel+buy).

### UX — creation surfaces (to design)

Product and UX are **not fixed** in this plan. Capture **options** to evaluate during implementation:

1. **Location activity screen (today’s home)**  
   - Keep **“How many?”** for fixed count.  
   - Add **“Until…”** mode: dropdown or tabs for goal type (items / level / gold).  
   - Item goals: pick item from search (inventory, book of knowledge, or drop table hints).  

2. **Tasks page “Add task” / planner**  
   - Central place to compose goals without standing on a map tile (pick location + activity + goal).  
   - Good for **shop + travel** and cross-map plans.  

3. **Contextual shortcuts**  
   - Inventory: “Farm more” on an item → suggest gather node or monster drop source.  
   - Character: “Train to level N” → suggest battle location.  
   - Crafting UI: “Queue materials for this recipe”.  

4. **Quest parity**  
   - Quest log “Queue next step” stays; personal goals reuse the same goal widgets so quest and free play feel consistent.  

**Display on queue rows:** show goal text (“Until: 50× Palm Log”, “Until: Level 10”, “Buy: Health Potion × 5”) and progress bar against goal, not only kill/gather count. **Est.** line: fixed when deterministic; **Est.~** or range when RNG (drops, crits) or level curve uncertainty — match combat **Est.** conventions.

### Simulation and estimates

| Goal | Estimate challenge |
| --- | --- |
| Fixed count | Solved today. |
| Item from battles | Partially solved (`estimateCollectBattleLimit`, drop rate). |
| Gather until item | Deterministic per node (time = units × gather duration). |
| Level until | Model expected kills using `expPerKill` and level-up thresholds; refresh Est. on level-up reconcile (policy **to be decided**: reset epoch or adjust remaining). |
| Gold until | Needs average gold per kill or per gather; high variance → show estimate band or “unknown”. |
| Shop buy | Travel Est. + instant buy (deterministic if gold already sufficient). |

Battle sim loop already stops when `collectUntil` amount is reached; extend the stop check to other goal kinds in `lib/battle` and gather/craft flush paths in `features/tasks`.

### Shop buy as a queue task

**To be decided:**

- New task kind `shopPurchase` vs reusing a generic `activity` task.
- Whether purchase runs **automatically** when the queue reaches the shop (player pre-authorized cost) or pauses for confirm (breaks offline play).
- Sold slots and refresh: fail task vs skip vs wait for refresh if stock missing.

Default direction: **pre-authorized buy** (gold reserved or checked at execution) so offline queue stays hands-free.

### Persistence

- Persist goal fields on task objects in saved queue state (queue already persists — see [history/116-full_save_persistence.md](../history/116-full_save_persistence.md)).
- Migrate old tasks as `goalKind: fixedActions` with existing `amount`.

### YAML / config

- Goals are mostly **player-authored**; config supplies **hints** (which monsters drop item X, gather nodes for item Y) via existing monsters/professions/map data — no new file required for v1.
- Optional later: `farmingHints.yaml` linking items → suggested activities.

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Primary UX entry | Map-only vs Tasks planner vs both |
| One goal vs stacked goals | AND/OR stop conditions |
| Macro task row | Expand to N queue items vs one meta task |
| Gold goals without vendor sell | Battle/gather only until gold feature exists |
| maxCap defaults | Per goal kind to avoid infinite sim |
| Gather “until” across nodes | Single node only vs auto-chain nodes for same item |

## Suggested implementation order

1. **Types + shared `evaluateTaskGoal`** in `lib/tasks` (inventory baseline pattern from quest collect).
2. **Battle:** player-queue **collect until** from map UI; reuse sim stop logic.
3. **Gather:** **until inventory target** for one profession node.
4. **Battle:** **until level** with maxCap and Est. refresh rules.
5. **Gold until** (if gold sources are sufficient in v1 scope).
6. **Shop:** travel + purchase task kind and UI from map shop or planner.
7. **UX polish:** item/location pickers, “Farm more” shortcuts, unified goal picker component.

## Related docs

- [03-tasks.md](../features/03-tasks.md) — queue behavior, travel pairing, combat Est.
- [04-map.md](../features/04-map.md) — activities and shops
- [05-inventory.md](../features/05-inventory.md) — gold and items
- [history/116-full_save_persistence.md](../history/116-full_save_persistence.md) — full save snapshot
- Quest assignments in `quests.yaml` and `createTaskFromQuestAssignment` — align APIs

## Out of scope (first delivery)

- Full visual **quest builder** for designers.
- Arbitrary script goals (“until quest flag set”).
- PvP or player trading as gold sources.
- Auto-selling junk to hit gold goals (unless added elsewhere).

## Why change

- Matches how players think: **“I need 50 logs”** or **“I want level 10”**, not **“I guess that’s 37 gathers”**.
- Reuses proven **collect-until** battle code and quest queue patterns instead of one-off UIs per goal.
- Opens **travel + shop** and future crafting chains as **queue-native** plans without micromanaging each step.