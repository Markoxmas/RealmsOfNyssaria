# Inventory

Route: `/inventory`.

## Overview

- User sees **fixed-size inventory** with pagination (slots per page shown in the header).
- Slot contents and **gold** come from Redux; they update when tasks complete, loot is collected, crafting consumes or produces items, equipping moves items, or quests complete.

## Item slots

- User sees a **grid of slots**; empty slots are visibly empty.
- Filled slots show **item icon**, **stack count** when relevant, **rarity** border styling, and **tier badge** on equipment.
- User can **hover** an item to see an **equipment tooltip** (stats, requirements, comparison context using current character).

## Gold

- User sees **total gold** carried in inventory.

## Pagination

- User can **change pages** when inventory has more slots than one page holds.
