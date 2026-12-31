# Tasks

Routes: `/tasks`, `/tasks/:taskId/battle` (live battle view for combat tasks).

## Overview

- User sees the **global action queue** — timed work runs in order; progress continues based on task timestamps (including while away if state is persisted).
- The Tasks page **updates countdowns in real time** (animation-frame clock) while the page is open.
- The Tasks header shows **queue total** remaining time (centered, prominent): a plain duration when only deterministic tasks (gather, craft, travel) remain, or **`Est.`** when any **combat** task is still in the queue.

## Queue list

- User sees all queued tasks in order, or an empty state when the queue is empty.
- Each row shows task type, progress, remaining time or completion, and scheduled finish time where applicable.
- **Incomplete** tasks show a **cancel** control (×). User confirms in a dialog, then the task is removed.
- Cancelling a **not-yet-started** task only updates the queue (later tasks start sooner); no rewards summary.
- Cancelling a **running** task keeps rewards already earned; user may see a **Rewards so far** summary (gather/craft items already in inventory; combat grants deferred gold/items for finished kills only). Progress on the current monster or unit is lost.
- Remaining tasks in the queue are **rescheduled** from the cancel moment; **battle / dungeon / boss** tasks are **re-simulated** so fight timelines match the new slot (using current character stats).
- While fights are **running or waiting** in the queue, **equipping gear**, **socketing gems/enchants on worn items**, **spending a skill-tree point**, **changing consumable loadout or Settings thresholds**, **quest level-ups**, and **battle EXP level-ups** trigger a **combat queue reconcile**: unfinished battle/dungeon/boss tasks are **re-simulated** with current stats, **`grantedKills` and loot already granted are kept**, remaining `events` and **ETAs** update, and later queue items shift in time.
- Canceling a **map activity** also removes the **travel task** queued right before it. Later travels are **rebuilt** from the character’s real/projected location (e.g. after task 1 at Palm Forest, travel to task 3 skips canceled task 2’s destination).
- Canceling while **travel is in progress** (or canceling the destination activity mid-travel) moves the character **forward only for fully completed tile squares** (partial progress on the current square is lost); map position updates immediately and downstream travel legs are recalculated.

## Travel tasks

- When the user queues an activity **at a different map tile** than where the character will be (including after earlier queued work), a **travel task** is inserted **immediately before** that activity.
- Travel follows the **shortest-time A\*** route on the world map (4-directional). Each entered tile uses **minutes per terrain** from `game.yaml`; the character’s **travel speed** and **owned mount bonuses** scale that time. Blocked objects are routed around. The destination tile may be a blocked object (hut, castle, shop). **Sea** needs a sea mount and **mountains** need a mountain mount. If the destination cannot be reached, the place screen blocks queueing and explains why.
- The travel row shows destination name, tile count, progress, and countdown. **Travel tasks cannot be canceled** from the queue (cancel the following activity instead, which removes the paired travel leg per cancel rules).
- When travel **finishes**, the character’s **map position** updates to that destination. The completed travel row **stays visible** (tile count, duration context) until the user **clicks it** to clear—**no rewards modal**, and travel is **not** part of **Collect all rewards**.

## Gather tasks

- User sees profession gather work (item, amount, progress bar, countdown).
- Items and profession experience are granted **as each unit completes** (including while away).
- When a gather task **finishes**, the row opens a **rewards modal** summarizing everything earned on that task; **Collect** removes the row from the queue (inventory is not granted again).

## Craft tasks

- User sees crafting work (recipe, amount, progress, countdown).
- Materials, outputs, and profession experience apply **as each craft completes** (including while away).
- When a craft task **finishes**, user opens a **rewards modal** summarizing outputs for the full run, then **Collect** clears the row from the queue.

## Collect all completed tasks

- When one or more **reward-bearing** tasks are **finished** (gather, craft, combat), the Tasks page shows **Collect all rewards**.
- User opens one **merged** rewards modal (combined gold and items) and **Collect** clears those completed tasks (combat loot is claimed; gather/craft rows are dismissed). **Travel** rows are excluded—they are dismissed only by clicking the travel row itself.

## Battle tasks (monsters)

- Each task fights the **monster type and kill count** the user chose on the location screen (not a random monster from that place).
- Fight timing uses the character’s **skill loadout** (casting spells, physical attacks, DoTs, channeling spells, and buffs, slot priority, cooldowns, and the global cooldown after instant physical attacks, DoT applies, and buff applies). Monkeys use a configured physical skill; monsters without skills still attack on their `speed` interval.
- User sees kill count progress, **elapsed** time and **Est.** total from a **deterministic** combat estimate (mid damage, expected crit/block, deterministic drop kills for collect goals), and a **time** bar. The **actual** task schedule still comes from a one-time **random** upfront simulation.
- When battle power changes mid-queue from **gear / gems / enchants / quest rewards**, the fight timeline is **re-simulated with RNG** and the Est. **timer resets** with a fresh deterministic remaining duration.
- **Level-ups from kill EXP** may re-simulate the committed RNG timeline when stats change, but **do not** refresh or reset the deterministic Est. (that was already computed with level-ups in the kill chain).
- User can **open the battle view** while the task is running (link from the task row).
- When complete, user opens a **loot modal** to collect **gold and item drops** into inventory.
- Some battle tasks are **quest collect** tasks: progress tracks **quest items collected** into inventory vs a goal, not only kill count.
- When the character **dies** mid-farm (fixed kill-count battles only; not quest collect), the queue splits: the **battle segment completes** at the death (kills so far can be claimed like any finished battle), a **resurrection** wait runs for `game.yaml` `combat.resurrectionSeconds` (non-cancelable), then a **new battle task** continues the remaining kills (re-simulated). Resurrection rows sit in queue order between the battle segments they connect.
- **Resurrection tasks cannot be canceled** (same as travel). When resurrection finishes, dismiss the row by clicking it (no loot).
- A **single monster encounter** cannot run longer than `game.yaml` `combat.maxSingleFightSeconds` (1 hour by default). If neither side wins by then (e.g. heal stalemates), the fight **stops with no kill**: the battle segment ends with only rewards for kills already finished; remaining queued kills on that farm are **not** simulated and the queue moves on (no resurrection).

## Dungeon tasks

- User sees dungeon name, fight progress, and the same elapsed + **Est.** time UI as other combat tasks.
- User can **watch the fight** on the battle page during the run.
- When the dungeon run is complete, user **collects loot** via a modal (similar to battle).

## Boss tasks

- User sees boss fight progress and timing like other combat tasks.
- User can open the **battle view** during the fight.
- When complete, user **collects boss loot** via the loot modal.

## Battle view (sub-page)

- User sees **portraits** above each combatant’s name (class image from `classes.yaml` for the player; monster image from `monsters.yaml`), then **monster and character HP**, the character **class resource bar** (under HP), and the **yellow EXP bar** updating in real time during playback. Dungeon fights swap the monster portrait per step in the chain. The resource bar only drops when a skill **lands**; it does not jump back up while a cast bar is filling.
- Under the character, a **cast bar** fills while a casting spell is in progress and drains from full to empty while a channeling spell is active. The **spell name** sits above the bar (no “Cast” / “Channel” label). It stays **hidden** (but still reserves layout space) when nothing is casting or channeling so the skill row does not jump. Each new cast or channel **instantly** resets the bar (no shrink animation from the previous spell).
- The character’s **five skill slots** sit under the cast bar. A skill with a **reuse cooldown** shows a **countdown in whole seconds** over a darkened icon. Cooldowns keep counting down between kills in the same task. Active DoT and buff **durations** appear only on the effect icons under each combatant, not on loadout slots. **Hovering** a loadout slot or an active DoT/buff icon shows the same skill tooltip as on the Skills page.
- Below the skill row, **three consumable slots** mirror the Skills loadout. Each shows the item icon, remaining **inventory count** (during playback), and a **per-item cooldown** overlay in seconds (default 3 s) when auto-use fires in the sim.
- Active **DoTs** and **buffs** appear as small icons with a remaining-seconds timer on the monster or character they are affecting, in a **single horizontal row** (scrolls horizontally if needed). A self-buff stays visible on the character between kills while it lasts.
- **Floating combat numbers** rise from the center of each HP bar when hits and heals occur: **red** damage values (larger, faster motion with a shake for **critical** strikes) and **green** heal values (e.g. bloodsuck).
- Dungeons show **which fight** in the chain is active (e.g. 2/5).
- After death in a battle segment, the battle view shows **You died** and a **resurrecting** countdown when the following resurrection task is active (or open the resurrection row’s battle link for the full-screen wait).
- User can navigate **back to Tasks** from the battle page.
