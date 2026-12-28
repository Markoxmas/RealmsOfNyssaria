# Character

Route: `/character` (default home).

## Overview

- User sees their **character name** as the page title.
- Stats and bars reflect **Redux character state**; they update when equipment, combat, or progression changes (including after battles sync HP/EXP).
- When **`persistEnabled`** is `true`, the full character snapshot (level, EXP, attributes, worn gear with gems/enchants, map location, HP/shield/class resource) is **saved to `localStorage`** and restored on reload; combat stats are **recomputed on load** from equipment and skill-tree bonuses.

## Health and progression

- User sees a **HP bar** (current HP vs max HP).
- User sees a **class combat resource bar** under HP (e.g. **MP**, **Rage**, **Energy**) with name, current/max, and a **configurable bar color** from `classes.yaml`.
- User sees an **EXP bar** (yellow fill) with **level**, current EXP, and EXP needed for the next level.
- **Level-up** refills HP and the class resource pool to their new maximums.
- Each character **level** grants one **skill point**, including level 1. Points are spent on the Skills page skill tree.
- With **`starterSkillPointsEnabled`** (default `true`), a fresh character starts with **20 skill points** for testing. Level-ups still add one more point.

## Equipment

- User sees an **equipment layout** (head, shoulders, weapons, armor slots, etc.) around a central **wings** slot (larger square, fixed size).
- User can **click an equipment slot** (including **wings**) to open the equip flow.
- **Wings** are normal **equipment** (`subtype: wings`) in config; they support rarity, gem slots, and enchantments like other gear. Direct **stats** on the piece (e.g. travel speed) apply when equipped.
- Equipped items show in their slots; empty slots are visible and clickable.

## Equip flow (modal)

- User picks **one equippable item** from inventory that fits the slot, class, and level rules.
- User confirms with **Equip** or closes with **X**, backdrop click, or **Escape**.
- When the slot already has gear, user can **Unequip** to return it to inventory; stats recalculate and the item can appear in the equippable list again without closing the modal.
- If nothing qualifies, user sees a message that no equippable items are available.

## Dev defaults

- With **`starterWingsEquipped`** (`src/app/starterWingsEquipped.ts`, default `true` while persistence is off in dev), a **fresh** character starts with **Rapid Angel Wings** already equipped for faster map travel testing. Set the flag to `false` for an empty wings slot.

## Map position

- Character state tracks **map location**: **map part id** plus **tile row/col** within that part (0-based, same grid as place markers). New characters start at **Palm Forest** on **Verdant Marches**; the map screen shows a **green dot** on that tile when you view that part.

## Stats table

- User sees a **stats table** (class name from config, **subclass** name after one is chosen on the Skills page, STR/STA/INT/DEX with equipment bonuses where applicable, ATK, DEF, max HP, attack speed, crit, block, absorb, shield, bloodsuck, **travel speed** (default 10), etc.). Until a subclass is chosen, the Subclass row shows **—**.
- Values update when gear or underlying combat stats change; **socketed gems**, the piece’s **enchantment** (if set in config), **direct stats** on equipment (e.g. wings travel speed), and **skill-tree stat bonuses** add their bonuses.
