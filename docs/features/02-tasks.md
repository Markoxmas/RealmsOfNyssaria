# Tasks

Routes: `/tasks`, `/tasks/:taskId/battle` (live battle view for combat tasks).

## Overview

- User sees the **global action queue** — timed work runs in order; progress continues based on task timestamps (including while away if state is persisted).
- The Tasks page **updates countdowns in real time** (animation-frame clock) while the page is open.

## Queue list

- User sees all queued tasks in order, or an empty state when the queue is empty.
- Each row shows task type, progress, remaining time or completion, and scheduled finish time where applicable.

## Gather tasks

- User sees profession gather work (item, amount, progress bar, countdown).
- When a gather task **finishes**, the row becomes clickable to **dismiss** it from the queue (loot/items are applied as part of task completion logic).

## Craft tasks

- User sees crafting work (recipe, amount, progress, countdown).
- When a craft task **finishes**, user can **dismiss** the completed row from the queue.

## Battle tasks (monsters)

- Each task fights the **monster type and kill count** the user chose on the location screen (not a random monster from that place).
- User sees kill count progress and countdown until the simulated fights finish.
- User can **open the battle view** while the task is running (link from the task row).
- When complete, user opens a **loot modal** to collect **gold and item drops** into inventory.
- Some battle tasks are **quest collect** tasks: progress tracks **quest items collected** into inventory vs a goal, not only kill count.

## Dungeon tasks

- User sees dungeon name and progress through chained monster fights.
- User can **watch the fight** on the battle page during the run.
- When the dungeon run is complete, user **collects loot** via a modal (similar to battle).

## Boss tasks

- User sees boss fight progress and timing like other combat tasks.
- User can open the **battle view** during the fight.
- When complete, user **collects boss loot** via the loot modal.

## Battle view (sub-page)

- User sees **monster and character HP** (and character EXP bar) updating in real time during playback.
- Dungeons show **which fight** in the chain is active (e.g. 2/5).
- User can navigate **back to Tasks** from the battle page.
