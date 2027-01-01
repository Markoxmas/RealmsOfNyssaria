# Upgrade

Route: `/upgrade`.

## Overview

- User opens **Upgrade** from the main menu (between Inventory and Professions).

## Choose equipment

- User sees a **horizontally centered square slot** with a **+** when no equipment is chosen.
- User **clicks the square** to open a modal listing **worn equipment** (marked **Worn**) and **all equipment in inventory**.
- User **selects one item** in the modal (click again on the selected item to deselect).
- User confirms with **Choose** or dismisses with **Cancel**, **X**, **Escape**, or by clicking the backdrop.
- **Cancel** closes the modal without changing the item already shown in the square.
- **Choose** applies the modal selection and closes the modal; the chosen item appears in the square (or the square returns to **+** if nothing is selected).
- User can **click the square again** to reopen the modal with the current choice pre-selected.

## Equipment details (chosen piece)

- Under the square, user sees **gem socket lines** (violet stat bonuses or `<empty>`) when the piece has gem slots.
- User sees **enchantment stat lines** in amber when an enchantment is applied, or **No enchantment yet** in neutral text when none is applied.

## Gems, enchantments, and fuse tabs

- User sees tabs **Gems** (default) and **Enchantments** below the equipment details.
- When the chosen piece’s equipment template has a **`fusion`** cap in config, user also sees a **Fuse** tab.
- **Gems** tab shows a grid of **only gem items** from inventory (no empty slots).
- **Enchantments** tab shows **only enchantment items** that can apply to the chosen piece’s equipment slot type.
- User **selects one material** in the active tab (click again to deselect).
- User can **click a filled gem socket line** or **any enchantment stat line** (all enchantment lines select together) under the chosen piece to mark it for extraction; click again to deselect.
- Above the tabs, **Extract** is shown while equipment is chosen; it is **disabled** until a filled gem socket or an applied enchantment is selected. **Extract** returns that gem or enchantment item to inventory and removes it from the piece (gems in the material tabs update accordingly).
- **Insert** (Gems tab) and **Enchant** (Enchantments tab) are always visible; each is **disabled** until a material is selected and the piece meets the usual rules (free socket / no enchantment yet).
- Socketed gems and applied enchantments on inventory or **worn** gear update the piece immediately; when the piece is equipped, **character stats** (and combat bonuses) update to match. Equipping or unequipping still carries sockets, enchantments, and **fusion level** with the item.

## Fuse tab

- Equipment that supports fusion shows its name with a **`(current/max)`** suffix (e.g. **Crystal Blade (0/4)**) in tooltips and anywhere the fusion progress applies.
- **Fuse** tab lists **inventory equipment** with the **same item id** as the chosen keeper (other slots only — not the keeper inventory slot itself).
- When there are no valid donors, copy reads **There are no items to fuse.**
- User **selects one donor**, then **Fuse** (disabled until a donor is selected and the keeper is below its fusion cap).
- **Fuse** **consumes** the donor stack from inventory and **increments** the keeper’s fusion level by one.
- Each fusion level raises the piece’s **base** stats (attributes and `stats` bonuses on the template) and **rating stats from gems already socketed on that piece** (ferocity, vampirism, precision, etc.) by **`equipment.fusionStatIncreasePercent`** from `game.yaml` (default **10% per level**, linear on template values, **rounded down**). Non-rating gem stats (e.g. STR from a garnet), standalone gems in the bag, and applied **enchantments** are not scaled.