# Settings

Route: `/settings`.

## Overview

- User opens **Settings** from the main menu after **Book of Knowledge**.
- Settings control **when consumables on the Skills loadout are used automatically** during queued fights (battle, dungeon, boss).

## Auto-use thresholds

- **Use food when HP is below** — whole-number **percent** from **1** to **100** (default **20**). When HP drops under this line in combat, the sim uses an equipped **HP** consumable if one is ready.
- **Use potions when [class resource] is below** — same range and default for your class combat resource (e.g. **Mana** for mage). Uses a consumable whose `resourceId` matches that resource.
- Type a **whole number** from **1** to **100** in each field, then press **Save** (centered at the bottom of the page). Invalid input shows an error; nothing is applied until Save succeeds.
- Saved values are stored in Redux and **persist to `localStorage`** with other slices when **`persistEnabled`** is `true`.
- Saving changed thresholds **re-simulates unfinished combat tasks** in the queue (same as changing skills or gear).

## How auto-use picks items

- Only items in the **three consumable slots** on the Skills tab are considered.
- For each resource type (HP vs class resource), the **lowest slot number** with a matching item and stock is used first.
- Each consumable has a **cooldown** (3 seconds in default config). The same item id cannot fire again until cooldown expires; stock is reduced once per use.
- Inventory is reduced when uses **play out in real time** (including on the battle page and offline catch-up), synced from fight events.