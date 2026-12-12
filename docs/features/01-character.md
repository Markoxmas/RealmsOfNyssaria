# Character

Route: `/character` (default home).

## Overview

- User sees their **character name** as the page title.
- Stats and bars reflect **Redux character state**; they update when equipment, combat, or progression changes (including after battles sync HP/EXP).

## Health and progression

- User sees a **HP bar** (current HP vs max HP).
- User sees an **EXP bar** with **level**, current EXP, and EXP needed for the next level.

## Equipment

- User sees an **equipment layout** (head, shoulders, weapons, armor slots, etc.) around a central silhouette.
- User can **click an equipment slot** to open the equip flow.
- Equipped items show in their slots; empty slots are visible and clickable.

## Equip flow (modal)

- User picks **one equippable item** from inventory that fits the slot, class, and level rules.
- User confirms with **Equip** or closes with **X**, backdrop click, or **Escape**.
- When the slot already has gear, user can **Unequip** to return it to inventory; stats recalculate and the item can appear in the equippable list again without closing the modal.
- If nothing qualifies, user sees a message that no equippable items are available.

## Stats table

- User sees a **stats table** (class, damage type, STR/STA/INT/DEX with equipment bonuses where applicable, ATK, DEF, max HP, attack speed, crit, block, absorb, shield, bloodsuck, etc.).
- Values update when gear or underlying combat stats change; **socketed gems** and the piece’s **enchantment** (if set in config) add their stat bonuses (attributes, ATK/DEF, crit, attack speed, absorb, bloodsuck, etc.).
