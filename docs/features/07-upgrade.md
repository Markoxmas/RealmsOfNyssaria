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

## Gems and enchantments tabs

- User sees tabs **Gems** (default) and **Enchantments** below the equipment details.
- **Gems** tab shows a grid of **only gem items** from inventory (no empty slots).
- **Enchantments** tab shows **only enchantment items** that can apply to the chosen piece’s equipment slot type.
- User **selects one material** in the active tab (click again to deselect).
- User can **click a filled gem socket line** or **any enchantment stat line** (all enchantment lines select together) under the chosen piece to mark it for extraction; click again to deselect.
- Above the tabs, **Extract** is shown while equipment is chosen; it is **disabled** until a filled gem socket or an applied enchantment is selected. **Extract** returns that gem or enchantment item to inventory and removes it from the piece (gems in the material tabs update accordingly).
- **Insert** (Gems tab) and **Enchant** (Enchantments tab) are always visible; each is **disabled** until a material is selected and the piece meets the usual rules (free socket / no enchantment yet).
- Socketed gems and applied enchantments on inventory or **worn** gear update the piece immediately; when the piece is equipped, **character stats** (and combat bonuses) update to match. Equipping or unequipping still carries sockets and enchantments with the item.