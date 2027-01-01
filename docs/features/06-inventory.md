# Inventory

Route: `/inventory`.

## Overview

- User sees **fixed-size inventory** with pagination (slots per page shown in the header).
- **Category tabs** above the slot grid (**Equipment**, **Profession**, **Consumable**, **Upgrade**, **Quest**) filter which items are shown. With no tab selected, every slot (including empty) is visible. A selected tab shows only **filled** slots whose item type matches (Upgrade = gems and enchantments; Quest = quest tokens and **chest** items). Click the active tab again to clear the filter. Pagination applies to the filtered list; the header shows the filtered count.
- Slot contents and **gold** come from Redux; each filled slot stores a **runtime copy** of the item (created from config when the item enters inventory). Socketed gems and enchantments live **on that equipment object**, not as a separate overlay.
- When **`persistEnabled`** is `true`, **gold and all bag slots** persist to `localStorage` and override dev **`starterInventoryEnabled`** on reload; unknown item ids are dropped on load.
- Contents update when tasks complete, loot is collected, crafting consumes or produces items, equipping moves items, quests complete, or a shop item is bought.

## Item slots

- User sees a **grid of slots**; empty slots are visibly empty.
- Filled slots show **item icon**, **stack count** when relevant, **rarity** border styling, and **tier badge** on equipment.
- User can **hover** an item to see a **tooltip** — equipment shows **gem sockets** when the piece has slots (each socket shows the gem’s **stat bonus** in violet, or `<empty>` in neutral text, under the name/tier), base stats/requirements, then **enchantment stat bonuses** in amber when the piece has an `enchantment` applied; tooltips reflect **socketed gems and enchantments on that inventory stack** (including changes from the Upgrade screen). Standalone **gems** and **enchantment** items show stat bonuses (and valid equipment slots for enchantment items). **Consumables** (food and potions in `consumables.yaml`) show how much **HP**, **MP**, **rage**, or **energy** they restore; using them in combat is not implemented yet.

## Gold

- User sees **total gold** carried in inventory, with a gold marker beside the amount.
- **Chest** items (`items/chest-items.yaml`) list openable containers; weighted loot per chest is in **`chests.yaml`** (`rolls`: each inner array is one roll that picks a single outcome). **Double-click** a chest stack to **open** one; a modal shows **only that batch’s** loot and offers **Open 1**, **Open 10** (hidden if fewer than 10 remain), and **Open all**—each choice closes the modal and opens a **fresh** one with loot from just that batch (same stack until empty).
- **Double-click** an **equipment** stack in the bag to **equip** it when your class and level allow (rings fill the first empty ring slot, otherwise replace ring 1).
- A new game starts with **10000 gold**. With **`starterInventoryEnabled`** (dev default), the bag gets **one** of every config item (**five** **Crystal Blade** copies when **`starterFusionTestEnabled`** is on for fuse testing), **100** of each **consumable**, and **5** of each **chest**; seeded armor and accessories are restricted to **mage** so they match the default test character (ranger **Bow** is the main exception). Extra **alternate mage gear** (e.g. Ironskin Chest vs Spellweave Chest, Crystal Blade vs Training Sword) supports equip-modal stat comparisons.
- Buying a shop offer **subtracts** that slot’s gold cost and adds the offered amount of the item.

## Pagination

- User can **change pages** when inventory has more slots than one page holds.
