# Version 1.0 — Feature overview

Realms of Nyssaria is an idle RPG: you have a character who travels a map, plans actions in advance, and keeps progressing while offline. Most activity takes real time to complete. Player progress is stored in `localStorage` (single-player; anti-cheat is out of scope). Cloud sync is not required for v1.

## Engine and config

The game is driven by a shared **engine** that accepts a **world config**. Rules for characters, spells, monsters, the map, locations, and what you can do where live in **YAML-based configs** (multiple files, since a full world gets large).

- The engine defines what is possible in the game.
- A config pack defines a concrete world: monsters, locations, art references, drop tables, and so on.
- Someone else can author a new config (and assets) to create a different world without rewriting the engine.
- Changing balance or content is done by editing config, not by hardcoding rules in the UI.

## Action queue and offline play

- You can plan **X actions ahead** (travel, fight, craft, gather, etc.).
- Each action takes time to complete.
- The game continues while you are away; on return, progress is applied from saved state and elapsed time.
- State lives primarily in `localStorage`.

## Map

- The world map is made of **parts** arranged in an **X × X** grid of parts.
- You move between adjacent parts (**up / down / left / right**).
- Each part shows **locations** as clickable dots.
- You **travel** between locations; travel takes time and is queued like other actions.
- Locations determine what you can do there (combat, gathering, quests, and so on).

## Character

- Characters have a **level** (maximum level decided later).
- **Classes** for v1: **warrior**, **mage**, **ranger**.
- **Spells** for combat (class-appropriate).
- **Gear** can be equipped; gemming and upgrading are part of the gear progression direction for v1.
- **Inventory** holds items, materials, quest items, and unequipped gear.

## Battle

Combat is resolved by the engine into a calculated sequence of events, then optionally played back in the UI.

### Encounter types

- **Random spawn chain**: a sequence of monsters spawn one after another (can be only one monster).
- **Dungeon**: a fixed chain of monsters you must defeat in order.
- **Boss**: larger fights with a **respawn timer**; typically longer encounters.

### Resolution and playback

- Damage and battle outcomes are computed up front into an **array of actions**.
- If you watch the fight, actions carry **timestamps** that drive short animations.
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
- **Shops** (buying gear) come later; not a hard v1 requirement.
- **Rarity**: generated as white / green / blue / purple.
- **Tier**: e.g. tier 1, tier 2, tier 3 (and beyond as content grows).
- Equipped gear can be **gemmed** and **upgraded** as part of progression.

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

## Related docs

- [architecture.md](architecture.md) — where engine/config, `src/lib/`, Redux, and UI live in the repo  
- [tech-stack.md](tech-stack.md) — stack, Redux naming, tests, npm age policy  
- [history/](history/) — chronological log of what was already implemented (use to gap-check v1)  
- [features/](features/) — what the player can do per main menu area (implemented behavior)  
- [.cursor/skills/implement-feature/SKILL.md](../.cursor/skills/implement-feature/SKILL.md) — end-to-end workflow when building toward these plans  
- [AGENTS.md](../AGENTS.md) — when to pull each doc and skill into context  
