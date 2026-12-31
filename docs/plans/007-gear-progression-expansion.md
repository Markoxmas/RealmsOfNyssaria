# 007 — Gear progression beyond gems & enchantments

**Status:** Not implemented (discovery / product plan)

## Problem (today)

- **Item power** is mostly decided when the piece drops or is crafted: **tier**, **rarity**, base stats, and **gem socket count** come from [`equipment.yaml`](../../src/config/default/yaml/items/equipment.yaml). There is no in-game way to raise tier or re-roll base stats on a piece you already own.
- **Player-driven upgrades** on the [**Upgrade** screen](../features/06-upgrade.md) are limited to:
  - **Socketing gems** (stat bonuses from gem items),
  - **Applying one enchantment** per piece (replace/extract),
  - Doing the same on **worn** gear with immediate stat recalc.
- **Progression loop** for a slot: farm a **better drop** → move gems/enchant → repeat. Once BiS-tier gear is found, horizontal grind thins out except chasing **better gems/enchants** and **higher content tier** drops.
- [v1-plans.md](../v1-plans.md) mentions gear being “**gemmed and upgraded**,” but **upgrade** in code means gem/enchant only — no **+level**, **reforge**, **socket unlock**, or **item evolution** yet.
- Future systems (secondary ratings — [history/128-secondary_rating_stats.md](../history/128-secondary_rating_stats.md); [10-achievements.md](../features/10-achievements.md) full-tier achievements) assume interesting long-term gear goals; today those goals peak at “full sockets + enchant” per piece.

## Goals for expanded progression

Design additions should:

1. **Stay idle-friendly** — meaningful progress from queueable activities (gather, craft, kills), not twitch minigames.
2. **Config-first** — costs, caps, and curves in YAML ([126](../history/126-global_game_and_class_config.md) or `gearProgression.yaml`), not one-off UI logic.
3. **Compose with existing** — gems/enchants remain valuable; new systems add **parallel sinks** or **later-phase** goals, not instant obsolescence.
4. **Per-piece identity** — ideally a favourite sword can **grow** with the character instead of only being replaced.
5. **Clear UI home** — extend `/upgrade`, add sub-routes, or add a **Forge** nav item — **to be decided** after picking features.

This plan **does not** mandate a full WoW clone; it compares **options** so you can choose a coherent v1.5 / v2 gear meta.

## What already exists (build on)

| Layer | Today |
| --- | --- |
| Equipment instances | Runtime `EquipmentItem` with `gems[]`, optional `enchantment` on the object ([history/077](../history/077-inventory_runtime_item_instances.md)) |
| Tiers & rarity | Template fields on gear; tier shown in UI when ≥ 1 |
| Professions | Smithing / crafting can produce gear and materials |
| Combat | Stats from equipment + gems + enchants + skill tree; queue **reconcile** on gear changes |
| Inventory tabs | **Upgrade** tab = gems + enchantment items |

## Candidate upgrade tracks (evaluate & pick)

Each row is a **potential** system. None are committed until product picks a bundle.

### A. Vertical item power (+N / awaken)

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Upgrade level** (+1 … + cap per tier) | Spend gold + materials (ore, bars) on Upgrade screen | Same item gets higher base atk/def or ilvl-style scaling |
| **Awaken / ascend** | Threshold at +max → consumes duplicate or boss token → tier bump on the **same** icon/name |

**Pros:** Strong “my weapon grew with me” fantasy; fits idle repeat crafts. **Cons:** Balance vs drop treadmill; must cap or drops feel worthless. **Hooks:** smithing recipes, [126](../history/126-global_game_and_class_config.md) costs.

### B. Stat reroll (reforge / temper)

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Reforge secondaries** | Reroll rating rolls ([128](../history/128-secondary_rating_stats.md)) or flat bonus lines | Chase BiS stat distribution without new item id |
| **Temper slot** | Pick one stat line to increment per temper (small steps) | Deterministic grind |

**Pros:** Extends life of drops; good for affix-heavy design. **Cons:** RNG frustration; needs preview UI and pity rules.

### C. Socket & enchant expansion

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Unlock socket** | Consume “drill” or gold to add 1 socket up to max | Gem progression not limited by drop luck alone |
| **Second enchant slot** | Rare unlock (class quest, boss) | More build variety; conflicts with “one rune” simplicity |
| **Gem quality** | Fuse 3× lesser → greater gem | Horizontal gem progression |

**Pros:** Minimal new UI if built as Upgrade tabs. **Cons:** Power inflation; UI clutter on tooltips.

### D. Set / link bonuses

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Set tags** on items | Wear 2/4/6 pieces of `kingsguard` | Collect sets over months |
| **Soulbind link** | Pair weapon + off-hand for bonus | Encourages themed pairs |

**Pros:** Collection goals; idle-friendly “collect the set.” **Cons:** BiS becomes rigid; more YAML authoring.

### E. Legendary affix / named effect

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Crafted legendary** | Long craft chain adds unique proc to base item | Chase items with identity beyond stats |
| **Drop only, then empower** | Legendary drops weak; upgrade quest empowers it | Ties to quests/bosses |

**Pros:** Memorable builds; synergizes with [006](006-transferable-dots-and-debuffs.md) specs. **Cons:** Sim + balance burden per affix.

### F. Account / slot meta (slow burn)

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Armory mastery** | Kills while wearing slot type → tiny permanent bonus to that slot | Always-on drip |
| **Catalyst slots** | Account-wide buff when any piece hits +X | Meta goal across alts (if alts ever exist) |

**Pros:** Never “done” without huge power creep per character. **Cons:** Easy to forget; track in achievements ([10-achievements.md](../features/10-achievements.md)).

### G. Cosmetics / presentation (low combat power)

| Idea | Player action | Progression feel |
| --- | --- | --- |
| **Transmog / appearance** | Unlock look; stats from underlying gear | Collection without power (overlaps `skins.yaml` when unlock rules land) |
| **Weapon glow tier** | Tied to +N or set completion | Visible progression |

**Pros:** Motivation without sim churn. **Cons:** Art pipeline; separate from combat balance.

## Systems deliberately **not** recommended as first add-ons

| System | Why defer |
| --- | --- |
| Full random loot re-roll of **all** stats | Undermines readable items; huge inventory churn |
| Destructive fail-on-upgrade (item breaks) | Poor fit for idle / offline queue tone unless opt-in hard mode |
| Real-time mini-games | Out of genre |
| Paywall currencies | Out of scope (single-player, no monetization plan) |

## Suggested product bundles (pick one direction)

**Bundle 1 — “Smith’s path” (crafting idle)**  
+ Upgrade level (+N) with smithing materials, optional awaken at cap, **no** random reforge. Gems/enchants stay as today.

**Bundle 2 — “Optimizer” (ARPG chase)**  
Reforge/temper secondaries ([128](../history/128-secondary_rating_stats.md)), socket unlock, **no** +N until later.

**Bundle 3 — “Collector” (sets & legendaries)**  
Set bonuses + one empowered legendary slot; minimal +N.

**Bundle 4 — “Layer cake” (long-term)**  
Phased: (1) +N + costs in YAML → (2) reforge → (3) one set tier → avoid shipping all at once.

## Cross-cutting design questions

| Topic | Notes |
| --- | --- |
| Power budget | How much power from +N vs gems vs drops vs skill tree? |
| Worn vs inventory | All new actions should support **worn** pieces like gems ([history/079](../history/079-upgrade_worn_equipment.md)) |
| Tier vs +N | Does +N on tier-1 gear compete with fresh tier-3 drops? |
| Materials | New profession items vs reuse ore/bars from existing nodes |
| UI surface | Tabs on `/upgrade` vs new **Forge** route |
| Achievements | “Max upgrade a weapon,” “Full tier-3 + enchant + 3 gems” ([10-achievements.md](../features/10-achievements.md)) |
| Saves | New fields on `EquipmentItem` (`upgradeLevel`, `reforgeSeed`, …) must persist |

## Suggested workflow (this plan → implementation plans)

1. **Workshop** — Choose bundle (or custom mix) and anti-goals (e.g. “no break on fail”).
2. **Narrow spec** — One follow-up **implementation** plan per chosen system (e.g. `007b-item-upgrade-level.md` or fold into feature work).
3. **YAML sketch** — Costs, caps, which slots eligible.
4. **Spike** — One weapon +N in lib + Upgrade UI vertical slice.
5. **Balance pass** — Reconcile combat Est., monkey time-to-kill, tier milestones.

## Related docs

- [06-upgrade.md](../features/06-upgrade.md) — shipped gem/enchant UX
- [05-inventory.md](../features/05-inventory.md) — tooltips, equipment instances
- [history/072-gem_and_enchantment_item_types.md](../history/072-gem_and_enchantment_item_types.md)
- [128-secondary_rating_stats.md](../history/128-secondary_rating_stats.md)
- [../history/126-global_game_and_class_config.md](../history/126-global_game_and_class_config.md)
- [10-achievements.md](../features/10-achievements.md)

## Why change

Gems and one enchant per piece are a **solid base** but not a full **continuous gearing game**. Explicitly choosing the next layer (+N, reforge, sets, sockets, or meta mastery) avoids ad-hoc one-off features and keeps progression interesting after the first tier-up drop — without committing to every MMO knob at once.