# Version 1.0 — Feature overview

Realms of Nyssaria is an idle RPG: you have a character who travels a map, plans actions in advance, and keeps progressing while offline. Most activity takes real time to complete. Player progress is stored in `localStorage` (single-player; anti-cheat is out of scope). Cloud sync is not required for v1.

## Engine and config

The game is driven by a shared **engine** that accepts a **world config**. Rules for characters, combat skills, monsters, the map, locations, and what you can do where live in **YAML-based configs** (multiple files, since a full world gets large).

- The engine defines what is possible in the game.
- A config pack defines a concrete world: monsters, locations, art references, drop tables, and so on.
- Someone else can author a new config (and assets) to create a different world without rewriting the engine.
- Changing balance or content is done by editing config, not by hardcoding rules in the UI.

## Action queue and offline play

- You can plan **X actions ahead** (travel, fight, craft, gather, etc.).
- Each action takes time to complete.
- The game continues while you are away; on return, progress is applied from saved state and elapsed time.
- State lives primarily in `localStorage`.
- **Goal-based queueing** (stop when you have enough of an item, reach a level, hit a gold target, or complete a travel-and-shop buy) is planned in [plans/008-goal-based-queue-tasks.md](plans/008-goal-based-queue-tasks.md); today most tasks use a fixed kill or gather count (quest battles already support collect-until for quest items).

## Map

- The world map is made of **parts** arranged in an **X × X** grid of parts.
- You move between adjacent parts (**up / down / left / right**). A **world overview** to see all parts and jump the map view in one step is planned in [plans/010-world-map-overview.md](plans/010-world-map-overview.md).
- Each part shows **locations** as clickable dots.
- You **travel** between locations; travel takes time and is queued like other actions. Routes use **A\*** shortest-time pathfinding around blocked tiles, with owned **mount** bonuses and sea/mountain mount requirements.
- Locations determine what you can do there (combat, gathering, quests, shops, and so on).

## Character

- Characters have a **level** (maximum level decided later).
- **Classes** for v1: **warrior**, **mage**, **ranger**, defined in [`classes.yaml`](../src/config/default/yaml/classes.yaml). Each class has two **subclasses**; the player picks one on the Skills page and that choice selects the skill tree. Equipment restrictions stay on **class**, not subclass.
- **Combat skills** (class-appropriate): defined in config with **cooldowns**; **instant**, **cast**, and **channeled** skills; **buffs** and **debuffs** on character and monsters. Unattended fights use loadout **slot priority** so queued battles match playback. Casting spells, physical attacks, DoTs, channeling spells, and buffs are in combat now.
- **Gear** can be equipped; gemming and upgrading are part of the gear progression direction for v1.
- **Inventory** holds items, materials, quest items, and unequipped gear. **`/inventory`** has **category tabs** (equipment, profession, consumable, upgrade, quest) to filter the bag view — see [features/06-inventory.md](features/06-inventory.md).

## Battle

Combat is resolved by the engine into a calculated sequence of events, then optionally played back in the UI.

### Encounter types

- **Monster fights** (map locations): the location lists **specific monsters**; you choose **which monster** and **how many** kills to queue. Each battle task repeats that same monster (not a random pick from the location pool). Combat damage and drops are still random.
- **Dungeon**: a fixed chain of monsters you must defeat in order.
- **Boss**: larger fights with a **calendar-aligned respawn interval** (hour/day grids from `game.yaml` `scheduling.rootDay`); one credited kill per interval.
- **Raid** (planned): like a dungeon (**ordered trash and bosses**), but **cleared fights stay dead** for the current **reset cycle**, you can **die and retry** without losing that progress, and the **whole instance resets** on an interval — see [plans/009-raids.md](plans/009-raids.md).

### Combat skills (v1 target)

- Skills are **data-driven** (YAML), shared by classes and eventually monsters.
- Effects include damage, healing, shields, and applying timed **buffs/debuffs** (stat changes, DoT, control—exact set TBD).
- **Cooldowns** and cast/channel **time** affect when the next action can occur and how long fights take.
- **Today:** fights resolve **casting spells**, **physical attacks**, **DoTs**, **channeling spells**, and **buffs** from the five-slot loadout (and monster skill lists). **Loadout** persists when saves are enabled; **casting spells** and **physical attacks** support **on-use proc** triggers (`onUseTriggers` in YAML). Per-class **combat resources** (MP, rage, energy) and **skill resource costs** ship in [`classes.yaml`](../src/config/default/yaml/classes.yaml) — see [features/01-character.md](features/01-character.md) and [history/113-class_combat_resources.md](history/113-class_combat_resources.md). **Food / potion battle slots** and auto-use at HP and resource thresholds ship in [history/114-combat_consumables.md](history/114-combat_consumables.md) and [features/13-settings.md](features/13-settings.md). **Death / resurrection** and a **per-fight time cap** ship in [history/138-combat_death_resurrection_tasks.md](history/138-combat_death_resurrection_tasks.md) — see [features/03-tasks.md](features/03-tasks.md). **Transferable DoTs/debuffs** across chained kills are in [plans/006-transferable-dots-and-debuffs.md](plans/006-transferable-dots-and-debuffs.md). **Skill trees** (learn / upgrade / stat-bonus nodes, skill points, Skills page) are in [`skillTrees.yaml`](../src/config/default/yaml/skillTrees.yaml), one tree per **subclass**. **Config-owned classes and subclasses** live in [`classes.yaml`](../src/config/default/yaml/classes.yaml). Switching subclass after the first choice is still out of scope.

### Resolution and playback

- Damage and battle outcomes are computed up front into an **array of actions** (today: auto-attacks; later: skill events included).
- If you watch the fight, actions carry **timestamps** that drive short animations.
- **Combat feedback:** while watching the battle page, **floating damage and heal numbers** (MMORPG-style)—**red** damage on the defender’s HP bar, **green** heals on the character, crits **larger** with faster motion; blocked-hit labels still TBD.
- You can watch, or let the fight finish while offline / unattended.
- Results (loot, XP, quest progress) apply the same either way.

## Professions

WoW-style professions: timed gathering and crafting you can train over time.

Illustrative examples (exact list may evolve):

- Enchanting
- Crafting
- Jewelcrafting
- Herbalism

Players collect materials, queue crafts/gathers, and improve profession skill through use. Recipes and nodes are defined in config.

## Gear

- Drops from **monsters**, **dungeons**, and **bosses**.
- **Shops** — map places can host a merchant. Stock is a configured slot grid, rolled from per-slot item probabilities, gold costs, and amounts, and rerolled daily, weekly (on a configured weekday), or monthly (1st). Stackable offers can sell more than one unit; unstackable gear sells as 1. Palm Forest and Highmarket have the daily example shop. The player selects a slot and buys it once per refresh if they have enough gold and inventory space. Player behavior: [features/04-map.md](features/04-map.md).
- **Rarity**: generated as white / green / blue / purple.
- **Tier**: e.g. tier 1, tier 2, tier 3 (and beyond as content grows).
- Equipped gear can be **gemmed**, **enchanted**, and **fused** on the Upgrade screen ([features/07-upgrade.md](features/07-upgrade.md)); **gem combining**, **transform / ascend quests**, and richer gating are tracked in [plans/011-quest-unlocks-and-item-transform.md](plans/011-quest-unlocks-and-item-transform.md).

## Quests

- Objectives such as kill N of a monster or collect N quest items.
- Quest givers provide readable **story / dialogue** text.
- Progress tracks while you play (including via the action queue / offline catch-up).

## Library

A book of knowledge that exposes game information from config:

- Monster stats, attacks, health
- Drop tables and drop rates
- Where content appears / what you can do where
- Other discoverable config-backed facts

Entries fill in as you **unlock** content. Includes **search** so you can find entries quickly.

## Engine config (shipped)

- **Global game config** — `game.yaml` holds character leveling (`maxLevel`, `baseExp`, `expConst`), `character.ratingPerPercent`, inventory `slotCount`, and travel terrain times; per-class starting baselines and attribute growth live in `classes.yaml`. See [history/126-global_game_and_class_config.md](history/126-global_game_and_class_config.md) and [history/128-secondary_rating_stats.md](history/128-secondary_rating_stats.md).

- **Secondary ratings** — gear grants integer ratings (Haste, Precision, Ferocity, Fortitude, Vampirism, Resistance) converted to combat fractions via `game.yaml`; skill trees may still add direct crit/speed fractions. See [history/128-secondary_rating_stats.md](history/128-secondary_rating_stats.md).

## Presentation

- **Portraits (partial)** — class portrait on Character, combatant portraits in battle, merchant portrait on the shop screen (`classes.yaml`, `monsters.yaml`, `shops.yaml`). **`skins.yaml`** stubs alternate looks; unlock/selection and **place scene** art on location screens are still open.

## Meta progression (planned)

- **Achievements** — YAML-defined milestones (kills, items, professions, quests, companions, and more) with lifetime counters, requirement lists, unlock toasts, and a dedicated **Achievements** nav page; see [features/10-achievements.md](features/10-achievements.md) and [history/137-achievements_professions_quests_item_types.md](history/137-achievements_professions_quests_item_types.md).

## Related docs

- [plans/](plans/) — planned refactors and improvements (not necessarily v1 scope)  
- [architecture.md](architecture.md) — where engine/config, `src/lib/`, Redux, and UI live in the repo  
- [tech-stack.md](tech-stack.md) — stack, Redux naming, tests, npm age policy  
- [history/](history/) — chronological log of what was already implemented (use to gap-check v1)  
- [features/](features/) — what the player can do per main menu area (implemented behavior)  
- [.cursor/skills/implement-feature/SKILL.md](../.cursor/skills/implement-feature/SKILL.md) — end-to-end workflow when building toward these plans  
- [AGENTS.md](../AGENTS.md) — when to pull each doc and skill into context  
