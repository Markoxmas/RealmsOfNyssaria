# Professions

Route: `/professions`.

## Overview

- User sees one **expandable card per profession** from world config (gathering and crafting professions).
- **Level and EXP** on each card update when the player completes gather/craft tasks that award profession EXP.
- When **`persistEnabled`** is `true`, **`progressById`** (level and EXP per profession) is saved to `localStorage` and merged with the current config profession list on reload.

## Profession card (collapsed header)

- User sees **profession name** and **level** (current / max).
- User sees a **profession EXP bar** until max level; at max level user sees that **max level is reached**.
- User toggles the card **open or closed** to see details.

## Gathering professions

- User sees a list of **gather items** tied to that profession and the **profession level** required for each.
- Items the player has not unlocked yet appear **locked**; unlocked items show in the catalog.

## Crafting professions

- User sees **recipes** with materials required, output, duration, and EXP per craft.
- Locked recipes show until profession level meets the recipe level.
- For unlocked recipes, user sees **what they have** vs required materials and outputs.
- User sets **craft amount** (stepper, capped by available materials) and **Craft** to queue a **craft task** (then navigates to Tasks).
- Crafting **consumes materials** when the task is queued/applied per game rules.
