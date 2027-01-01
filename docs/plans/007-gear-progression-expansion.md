# 007 — Gear progression (layered meta)

**Status:** Partially implemented — gems, enchantments, rarity/tier drops, and Upgrade UI ship today; gem **combining**, **fusion**, and **item-transform quests** are design targets below.

## Problem (today)

- **Item power** is mostly fixed at drop/craft time: **tier**, **rarity**, base stats, and **gem socket count** come from equipment templates ([`equipment.yaml`](../../src/config/default/yaml/items/equipment.yaml)). There is no **fusion** level or **transform** into a new item id yet.
- **Player-driven upgrades** on [**Upgrade**](../features/07-upgrade.md) cover **socketing gems** (with extract), **one enchantment** per piece (with extract), including **worn** gear with immediate stat recalc.
- **Progression loop** today: chase **better rarity** while leveling → chase **higher tier** sets → polish pieces with gems and enchants. Horizontal depth after BiS drops is thin until the layers below land.
- [v1-plans.md](../v1-plans.md) says gear is “gemmed and upgraded”; **upgrade** in code means gem/enchant only — not gem **tier fusion**, item **fusion**, or **transform quests**.

## Target vision (how gearing should feel)

Progression is **layered**. Each layer adds power or identity without replacing the others. The player repeatedly **gears a full set** as content **tiers** step up (e.g. five tiers ⇒ five full-set gearing passes over a long horizon).

```text
Tier climb (full sets) ─────────────────────────────────────────►
     │
     ├─ Drops: rarity ladder while leveling (common → … → unique / red frame)
     ├─ Gems: leveled gems in sockets; combine in crafting; safe to socket (extract)
     ├─ Enchants: crafted consumable items; farm mats via professions; apply & consume
     ├─ Fusion: duplicate same item → fuse into yours up to config cap
     └─ Transform quest: hard, gated quest → same slot becomes a new item id
```

## Layer 1 — Rarity (drop treadmill while leveling)

| Aspect | Direction |
| --- | --- |
| **Source** | Mostly **monster / dungeon / boss** drops while leveling and pushing new areas |
| **Ladder** | Existing rarities in config/UI: **common → uncommon → rare → epic → unique** (unique = distinctive **red border** presentation) |
| **Role** | First pass of “this slot is better” without crafting; higher rarity = better base stats and often more gem sockets |
| **Config** | Stays on equipment templates (`rarity`, `tier`, stats); no new runtime fields required for this layer |

## Layer 2 — Gems (sockets; combine tiers via crafting)

| Aspect | Direction |
| --- | --- |
| **Today** | Equipment has **socket count**; player sockets **gem items** on Upgrade; **Extract** returns gems to inventory ([07-upgrade](../features/07-upgrade.md)) |
| **Gem levels** | Gems exist (or will) as **leveled** items — lower tier gems are stepping stones |
| **Combine** | **Crafting professions** combine lower gems into **higher-level** gems (recipe-driven, idle-friendly queue) |
| **Risk** | **No permanent loss** from trying builds: gems can be **removed** from sockets anytime via Extract, so socketing is not a trap |
| **Power** | Gem level adds stat bonuses on top of base gear; chases parallel to rarity/tier |

**Gap vs today:** gem **fusion / combine** recipes and UX (workshop tab or profession screen) — not only picking a gem from inventory.

## Layer 3 — Enchantments (crafted consumables)

| Aspect | Direction |
| --- | --- |
| **Today** | **Enchantment** item type; one enchant per equipment piece; extract like gems ([history/072](../history/072-gem_and_enchantment_item_types.md)) |
| **Loop** | **Farm resources** (gather nodes, kills, dungeons) → **crafting professions** produce **enchantment items** → apply on Upgrade → enchant **consumed on apply** (or replaced when swapping) |
| **Scope** | Any gear slot that supports enchantments (weapons first in content; extend to armor as designed) |
| **Config** | Enchant definitions on items; recipes reference profession level and material ids |

**Gap vs today:** breadth of enchant recipes tied to endgame mats; optional UI surfacing of “farm X to craft Y enchant.”

## Layer 4 — Fusion (same item, duplicate sink) — **not implemented**

Duplicate drops and craft outputs feed a **vertical** upgrade on a **keeper** piece.

| Aspect | Direction |
| --- | --- |
| **Config** | Equipment template optional **`fusion`**: positive integer = **maximum fusion levels** (e.g. `10` ⇒ up to **10** consumed duplicates, one per fusion level) |
| **Rule** | Player selects **keeper** instance + **donor** must be the **same item kind** (same template `id`; exact matching rules TBD for rolled stats) |
| **Effect** | Each fusion level **improves** the keeper (stat scaling curve in YAML — flat %, per-tier table, or per-item override TBD) |
| **Cap** | When `fusionLevel === fusion` from config, no more fuses |
| **UI** | Natural home: **Upgrade** or **Forge** sub-flow next to gems/enchant |

**Runtime (sketch):** persist `fusionLevel` on `EquipmentItem` instances; validate against template `fusion`; reducer consumes donor from inventory.

## Layer 5 — Item transform quests — **not implemented**

A **signature** chase: your favourite piece can become a **new item** (new id, new name/icon, higher ceiling).

| Aspect | Direction |
| --- | --- |
| **Per item** | Config links (or quest references) **source item template** → **transform quest** → **result item template** |
| **Gating** | Quest **unlock conditions** (level, tier, reputation, prior quest, drop possession, etc.) |
| **Difficulty** | Intentionally **hard** objectives — long kills, rare drops, dungeon clears — so the transform feels earned |
| **Outcome** | On completion, **keeper instance** becomes the **new item** (migrate sockets/enchants/fusion per product rules TBD) |

**Design note:** Transforms are **horizontal evolutions** (new identity), while **fusion** is **vertical** on the same identity.

## Layer 6 — Tiers (full-set gearing passes)

| Aspect | Direction |
| --- | --- |
| **Tiers** | Equipment **`tier`** (1, 2, 3, …) marks **content bands**; world may ship ~5 tiers over time |
| **Player loop** | For each tier band: acquire **full set** (all slots) at appropriate rarity → gems → enchants → optional fusion → optional transform on key pieces |
| **Progression** | Moving to **tier N+1** is a **reset scale** — new drops, recipes, and quests; prior tier pieces remain valid for alts/collection or as fusion fodder TBD |

Aligns with achievements like full-tier milestones ([10-achievements.md](../features/10-achievements.md)).

## What already exists (build on)

| Layer | Shipped |
| --- | --- |
| Rarity & tier on templates | Yes — `ItemRarity`, tier in tooltips |
| Equipment instances | Runtime `EquipmentItem` with `gems[]`, optional `enchantment` |
| Upgrade UI | Gem socket/extract, enchant apply/extract, worn gear |
| Professions | Smithing/crafting/gather — foundation for gem combine & enchants |
| Inventory | Equipment, gems, enchantments as items |

## Implementation gaps (ordered suggestions)

1. **Gem combine** — recipes + profession UI; gem level field if not already on templates.
2. **Fusion** — `fusion` on equipment YAML, `fusionLevel` on instances, lib + Upgrade/Forge UI, combat stat hook.
3. **Transform quests** — quest type or hand-in that swaps item id; content for one vertical slice weapon line.
4. **Tier content** — expand drops/recipes per tier so the “five full sets” loop has bands to play through.
5. **Balance** — power split: drops vs gems vs enchants vs fusion vs skill tree; reconcile combat Est. after each layer.

## Cross-cutting rules

| Topic | Notes |
| --- | --- |
| **Idle-friendly** | Combine, enchant craft, fusion fodder farms via **queue** — no twitch minigames |
| **Config-first** | Caps, curves, transform links, fusion scaling in YAML — not hardcoded UI |
| **Worn vs inventory** | Fusion and transforms must work on **equipped** pieces like gems ([history/079](../history/079-upgrade_worn_equipment.md)) |
| **Persistence** | New instance fields (`fusionLevel`, post-transform id) must survive saves |
| **Achievements** | Max fusion, transform complete, full tier-N set + gems + enchant |

## Out of scope (for this vision)

| System | Why |
| --- | --- |
| Random full-stat reroll on every click | Undermines readable items; not in the layered model above |
| Destructive fail-on-fusion | Poor fit unless explicit hard mode |
| Replacing gems/enchants with fusion only | Layers stack; none obsoletes the rest |

## Related docs

- [07-upgrade.md](../features/07-upgrade.md) — shipped gem/enchant UX
- [05-inventory.md](../features/05-inventory.md) — equipment instances, tooltips
- [history/072-gem_and_enchantment_item_types.md](../history/072-gem_and_enchantment_item_types.md)
- [128-secondary_rating_stats.md](../history/128-secondary_rating_stats.md) — secondary stats on gear (orthogonal to fusion scaling)
- [10-achievements.md](../features/10-achievements.md)
- [v1-plans.md](../v1-plans.md) — gear product summary

## Why this plan

Earlier drafts compared many MMO knobs (+N, reforge, sets). The **intended** game is narrower and clearer: **rarity while leveling**, **gems + enchants** with crafting loops, **fusion** as duplicate sink, **transform quests** as pinnacle identity shifts, and **tier bands** as full-set repeats — all composable and config-driven.