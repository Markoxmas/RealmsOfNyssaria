# Character

Route: `/character` (default home). Optional query: `/character?tab=achievements` or `/character?tab=reputation`. Legacy `/achievements` redirects to the achievements tab.

## Overview

- **Character** nav opens a page with three tabs: **Character** (default), **Achievements**, and **Reputation**.
- On the **Character** tab, the user sees their **character name** as the main heading.
- Stats and bars reflect **Redux character state**; they update when equipment, combat, or progression changes (including after battles sync HP/EXP).
- When **`persistEnabled`** is `true`, the full character snapshot (level, EXP, attributes, worn gear with gems/enchants, map location, HP/shield/class resource) is **saved to `localStorage`** and restored on reload; combat stats are **recomputed on load** from equipment and skill-tree bonuses.

## Health and progression

- User sees a **HP bar** (current HP vs max HP).
- User sees a **class combat resource bar** under HP (e.g. **MP**, **Rage**, **Energy**) with name, current/max, and a **configurable bar color** from `classes.yaml`.
- User sees an **EXP bar** (yellow fill) with **level**, current EXP, and EXP needed for the next level. The curve (`baseExp`, `expConst`, **max level**) comes from **`game.yaml`** (default max level **120**). At max level, only **“Level N”** is shown—the progress bar is hidden and no further level-ups occur.
- New characters use **per-class starting stats and growth** from **`classes.yaml`** (`starting` baselines and `levelUp` primary/secondary attribute growth). **Base travel speed** on a new character matches **`game.yaml`** `travel.referenceTravelSpeed`.
- **Level-up** refills HP and the class resource pool to their new maximums.
- Each character **level** grants one **skill point**, including level 1. Points are spent on the Skills page skill tree.
- With **`starterSkillPointsEnabled`** (default `true`), a fresh character starts with **20 skill points** for testing. Level-ups still add one more point.

## Equipment

- User sees a **class portrait** in the center of the equipment layout (image from `classes.yaml` for the character’s class).
- **Top row:** necklace and two ring slots. **Bottom row:** main hand, off hand, and **mount** (same size as weapon slots).
- Side columns: armor and accessory slots as before.
- User can **click an equipment slot** to open the equip flow. The **mount** slot is display-only.
- The mount slot shows the **owned mount currently used** on the character’s map tile (best speed bonus for that terrain). Hovering the mount shows its name and travel bonus.
- Equipped items show in their slots; empty gear slots are visible and clickable.

## Equip flow (modal)

- User picks **one equippable item** from inventory that fits the slot, class, and level rules.
- While the modal is open, **hovering** a candidate shows **green `(+N)`** / **red `(-N)`** on that item’s stat lines (base, gems, enchant) vs the **currently equipped** piece in that slot. Stats you would **drop** (e.g. Haste on old boots, none on new) appear as `+0 Haste (-50)` without indirect changes like Max HP.
- User confirms with **Equip** or closes with **X**, backdrop click, or **Escape**.
- When the slot already has gear, user can **Unequip** to return it to inventory; stats recalculate and the item can appear in the equippable list again without closing the modal.
- If nothing qualifies, user sees a message that no equippable items are available.

## Map position

- Character state tracks **map location**: **map part id** plus **tile row/col** within that part (0-based, same grid as place markers). New characters start at **Palm Forest** on **Verdant Marches**; the map screen shows a **green dot** on that tile when you view that part.

## Stats table

- User sees a **stats table**: one **Class** row shows the **subclass** display name when chosen on the Skills page, otherwise the base class name (e.g. Mage). **Max HP** and **max combat resource** are not listed here—they appear on the HP and resource bars. Other rows include STR/STA/INT/DEX (with equipment bonuses where applicable), ATK, DEF, crit, **attack speed**, block, absorb, shield, bloodsuck, and **travel speed** (default 10).
- Values update when gear or underlying combat stats change. **Socketed gems**, enchantments, and equipment grant **flat** stats (attributes, ATK/DEF, travel speed) or **secondary ratings** (Haste, Precision, Ferocity, Fortitude, Vampirism, Resistance). Ratings sum on the character and convert to attack speed, crit, block, absorb, and bloodsuck using **`game.yaml`** `character.ratingPerPercent`; **skill-tree nodes** can still add combat fractions directly. Hard caps in code: attack speed and crit rate **100%**, block and absorb **80%**; crit damage and bloodsuck have **no upper cap**.

## Reputation tab

See [14-reputation.md](14-reputation.md) for standing tiers, config, and UI behavior.
