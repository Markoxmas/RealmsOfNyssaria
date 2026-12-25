# 006 — Random map shops

**Status:** Stock, refresh, and shop view are implemented. Buying is not (items have no gold price yet).

## Problem (today)

- Map places can offer combat, gathering, dungeons, and bosses. There is **no merchant or shop**.
- Gear and other items come from drops, gathering, crafting, and quests. Gold is tracked in inventory, but nothing spends it at a location.
- [v1-plans.md](../v1-plans.md) listed shops as later work. This plan records the intended shop model before any config or code is added.

## Direction (target)

Places on the map can host a **merchant shop**. Shop definitions live in config. Runtime state tracks the current stock, which slots were bought, and when the shop last refreshed.

### Shop definitions (`shops.yaml`)

- Shops are defined in **`src/config/default/yaml/shops.yaml`**, loaded like other world YAML (not hardcoded in React).
- Each shop has at least:
  - **`id`** — stable shop id referenced from map parts.
  - **`merchantName`** — display name of the merchant (only merchant field for the first delivery).
  - **`slotGrid`** — two integers `[rows, columns]`. Example: `[2, 5]` means 2 rows of 5 slots (10 items).
  - **`refresh`** — how often stock rerolls:
    - **`daily`** — refresh every calendar day.
    - **`weekly`** — also requires **`refreshWeekday`** (`monday` … `sunday`). Refresh on that weekday.
    - **`monthly`** — refresh on the **1st** of each month.
  - **`slots`** — one entry per shop slot, in row-major order. Length must equal `rows * columns`.
- Each slot is an array of **`[itemId, probability]`** pairs:
  - `itemId` must exist in the items pack.
  - `probability` is a number in **`[0, 1]`**.
  - Probabilities in a slot **must sum to 1**, so a roll always picks exactly one item for that slot.

Illustrative shape (not a real config file yet):

```yaml
shops:
  - id: palm-forest-trader
    merchantName: Mira the Trader
    slotGrid: [2, 5]
    refresh: weekly
    refreshWeekday: monday
    slots:
      - - [palm-log, 0.7]
        - [super-palm-log, 0.3]
      # … remaining slots, 10 total for [2, 5]
```

### Map placement

- A map place opts into a shop by setting the shop **`id`** on that tile in **`src/config/default/yaml/mapParts/*.yaml`** (same pattern as `dungeons` / `boss` / `monsterBattle`).
- The place activity screen shows the merchant when that field is set.
- One shop id may be reused on more than one place only if later design says so; first delivery can treat each placed shop as its own runtime instance keyed by place + shop id.

### Stock roll

- On refresh, **each slot rolls independently** using that slot’s probability table.
- The rolled `itemId` is stored on the slot until the next refresh.
- Buying a slot marks it **bought**. The item can be bought **once** per refresh cycle. A bought slot stays empty / sold until refresh.
- Refresh **rerolls every slot** and clears all bought flags, so every slot has an item again.

### Refresh calendar

Refresh uses the **local calendar date** (and weekday when weekly). Stock changes at **midnight** when the next applicable date begins.

| Refresh | When stock rerolls |
| --- | --- |
| Daily | When the calendar date is after the last refresh date |
| Weekly | When the configured weekday has occurred since the last refresh (that weekday at midnight) |
| Monthly | When the calendar has reached the 1st of a month after the last refresh |

Runtime state stores **`lastRefreshedOn`** (the date the current stock was generated). Comparing that date to **today** (and weekday / day-of-month as needed) decides whether a refresh is due. If the player was away across several refresh boundaries, apply **one** refresh for the current period (do not replay every missed day).

### Game state

Persist shop runtime with the rest of the save (when persistence is enabled):

- **`lastRefreshedOn`** — date of the last stock generation.
- **Per slot** — rolled `itemId` and whether that slot is **bought**.

Refresh cadence itself stays in config; state does not duplicate `daily` / `weekly` / `monthly`.

On load, visit, or date change: if a refresh is due, reroll and reset bought flags before showing the shop.

### Layers (when implemented)

| Layer | Role |
| --- | --- |
| `shops.yaml` + loader | Merchant name, grid, refresh rules, slot probability tables |
| `mapParts/*.yaml` | Which place shows which shop id |
| `src/lib/` | Parse/validate shops, roll stock, decide if refresh is due |
| Redux | Current stock, bought slots, last refresh date |
| Place UI | Merchant name, slot grid, buy action, sold-out slots |

Buying spends gold and adds the item to inventory. **Item buy prices are not specified yet** (items currently have no shop price field). That must be decided before purchase can be implemented.

## Design decisions still needed (before implementation)

| Topic | Notes |
| --- | --- |
| Buy price | Where gold cost lives (item YAML vs shop slot) and whether price is fixed |
| Timezone | Local device date vs a fixed game timezone for “midnight” |
| Shared shops | Same shop id on two places: shared stock vs separate instances |
| UI route | Shop as a section on the place screen vs a nested shop view |
| Book of Knowledge | Whether merchants/shops appear in the library |

## Out of scope for first delivery (this plan)

- Buying and selling (no gold price on items yet).
- Selling items back to the merchant.
- Haggling, reputation, or limited gold sinks beyond buying listed stock.
- Combat skills or other unrelated systems.

## Related docs

- [04-map.md](../features/04-map.md) — place activity screen (shops will appear here once implemented)
- [05-inventory.md](../features/05-inventory.md) — gold and item slots
- [architecture.md](../architecture.md) — YAML / `lib/` / Redux / UI layers
- [v1-plans.md](../v1-plans.md) — product scope
