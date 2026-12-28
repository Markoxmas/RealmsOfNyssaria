# 010 — Inventory categories and tab filters

**Status:** Not implemented

## Problem (today)

- Items already have a coarse **`ItemType`** in types and YAML including **`consumable`** (`src/types/items/itemType.ts`, `consumables.yaml` — see [history/114-combat_consumables.md](../history/114-combat_consumables.md)).
- The **Inventory** page (`/inventory`) shows **every slot** in a fixed paginated grid — **no tabs or filters**. Finding gear among logs, quest tokens, and gems means paging through the full bag.
- **Upgrade** (`/upgrade`) already filters **gems** (and enchant flow) inside its own UI, but that logic is **not shared** with the main inventory screen.
- **Profession** items lump **gatherables**, **craft materials**, and **crafted outputs** under one type; players often think of “materials” as a separate bucket from “equipment” or “quest junk”.
- Quest items, upgrade mats, and future **food/potions** will clutter further without a **player-facing category** model and filter UX.

## Direction (target)

Give the inventory a **tabbed (or segmented) filter** so the player can view **only equipment**, **materials**, **upgrade items** (gems + enchantments), **quest items**, **consumables**, etc., while keeping the **same underlying slot array** (no separate bag DB required for v1 — **filter is a view** over slots unless product later wants isolated bags).

### Player-facing categories (illustrative tabs)

| Tab label | What it shows | Mapping (conceptual) |
| --- | --- | --- |
| **All** | Every filled slot (and empty slots for placement context — **to be decided**) | No filter |
| **Equipment** | `type: equipment` | Wearable gear |
| **Materials** | `type: profession` (optional split: gather-only vs craft mats — **to be decided**) | Logs, ore, craft inputs/outputs |
| **Upgrade** | `type: gem` \| `type: enchantment` | Socket/enchant mats (matches Upgrade screen mental model) |
| **Quest** | `type: quest` | Quest tokens and objectives |
| **Consumables** | Items with `consumable` profile (plan 009) | Food, potions, buff flasks |

Extra tabs (**Misc**, **Currency** if items represent tokens) — **to be decided**. Tab set should be **configurable or derived** from known `ItemType` + consumable flag so new categories do not require hardcoding ten tab names in React (e.g. `inventoryCategories` in YAML or a small map in `lib/inventory`).

### Category model (code)

**Option A (recommended for v1):** **Derived category** from existing `item.type` + optional flags (`consumable`, future `tags[]` on `ItemBase`) — no per-slot storage change.

**Option B:** Explicit **`inventoryCategory`** on each item in YAML — use when `profession` needs “material” vs “finished good” split without new `ItemType`.

Rules in `lib/inventory/`:

- `getInventoryCategoryForItem(item): InventoryCategoryId`
- `filterInventorySlots(slots, categoryId): { slotIndex, slot }[]` — preserves **real slot indices** for drag/equip/tooltip actions.

Single source of truth so Upgrade, Character equip picker, and future consumable slots use the **same** categorization.

### Inventory UI

- Add **tabs or segmented control** under the page title (mirror patterns from Skills or Upgrade pages).
- **Filtered view:**
  - **Filled slots only** in a dense grid with **slot index** still correct for clicks — **preferred** so “Materials” does not show 40 empty cells.
  - Or show empty slots only on **All** tab — **to be decided**.
- **Pagination** applies to **filtered results** (reset to page 0 on tab change).
- Header line: e.g. `12 materials · 50 per page` vs total slot count on All.
- **Gold** row stays visible on every tab.
- Tooltips and equip/upgrade shortcuts unchanged; only visibility changes.

### Config and content

- Audit `profession-items.yaml`, `equipment.yaml`, `quest` items, gems, enchantments — ensure every item has unambiguous category via `type` (and `consumable` when 009 lands).
- Optional **`inventoryCategories.yaml`** listing tab order, labels, icons, and which rule ids each tab includes — **to be decided** (keeps world rules in YAML per project conventions).
- Book of Knowledge may later cross-link categories; not required for first slice.

### Other surfaces (reuse filters)

| Surface | Benefit |
| --- | --- |
| **Character equip modal** | Default tab **Equipment**; optional “show all equippable” |
| **Upgrade material pickers** | Already gem-focused; align category helpers |
| **Quest / craft UIs** | “You need 5× palm log” → link opens Inventory on **Materials** tab |
| **Plan 009 consumable slots** | Pick from **Consumables** tab |

### Persistence and saves

- **No change** to saved slot shape if categories are derived ([005-full-save-persistence.md](005-full-save-persistence.md)).
- If explicit `inventoryCategory` is added to item config only, migration is config-side.

### Edge cases

| Case | Behavior |
| --- | --- |
| Item matches multiple rules | Consumable + quest rarity — **priority order** in `getInventoryCategoryForItem` |
| Unknown / legacy item id in slot | Show on **All** only or **Misc** |
| Search within tab | **Out of scope v1** unless trivial name filter added later |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Empty slots on filtered tabs | Hide vs show |
| Split profession tab | One “Materials” vs “Gatherables” / “Craft” |
| Tab list in YAML vs code | Designer-editable tab labels |
| Default tab | All vs remember last selected (localStorage) |
| Mobile bottom nav | Tab scroll vs overflow menu |

## Suggested implementation order

1. **`InventoryCategoryId` + `getInventoryCategoryForItem`** + tests (all current item types).
2. **`filterInventorySlotsForCategory`** + pagination helper.
3. **InventoryPage** tabs + filtered grid (filled-only).
4. Wire **009** consumable category when that plan adds item shape.
5. Optional: equip modal default tab; deep link `?tab=materials`.
6. Optional: `inventoryCategories.yaml` if tab metadata should be data-driven.

## Related docs

- [05-inventory.md](../features/05-inventory.md) — update when player-visible (required at implementation)
- [06-upgrade.md](../features/06-upgrade.md) — gem grid pattern
- [history/114-combat_consumables.md](../history/114-combat_consumables.md) — consumable items; [009-combat-consumables-and-death.md](009-combat-consumables-and-death.md) — death only
- [architecture.md](../architecture.md) — items config layout

## Out of scope (first delivery)

- Separate physical bags with different slot counts.
- Sorting (by name, tier, quantity) — can follow in another plan.
- Bank / shared storage.
- Selling junk from filtered tab.

## Why change

Players manage **many item roles** (wear, craft, quest, socket, eat). Tabs make the bag **scannable** without new storage mechanics, reuse existing **`ItemType`**, and give a clear home for **consumables** once plan 009 lands.