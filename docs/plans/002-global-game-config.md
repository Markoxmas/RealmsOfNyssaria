# 002 — Global game config

**Status:** Largely implemented (Dec 2026) — leveling + inventory in `game.yaml`; class starting/growth in `classes.yaml`; see `docs/history/126-global_game_and_class_config.md`.

## Problem (today)

- “World rules” are split across many YAML files **and** hardcoded TypeScript constants. There is **no single place** to see or tune global balance knobs.
- **Character leveling** uses `expRequiredForLevel(baseExp, expConst, level)` in `src/lib/character/`, but `baseExp` / `expConst` are **duplicated**: baked into `createInitialCharacter.ts` and **stored on every saved character**. There is **no `maxLevel`** cap in config.
- **Starter and growth** values live in small `lib/character/*` modules (`startingAttributeValue`, `primaryAttributeGrowth`, `secondaryAttributeGrowth`) and a large inline block in `createInitialCharacter.ts` (base HP/ATK/DEF constants, `travelSpeed`, crit defaults, etc.).
- **Inventory/global economy** basics are hardcoded: `inventorySlotCount` (100), starter **10,000 gold** in `createStarterInventoryState`, empty start at 0 gold.
- **Professions** already have per-skill curves in `professions.yaml` (`maxLevel`, `baseExp`, `expConst`) — same **formula family** as character level but separate authoring.
- **currency.yaml** only lists currency ids (gold icon/name), not economy-wide rules.
- Alternate config packs (a design goal in [v1-plans.md](../v1-plans.md)) cannot swap “Nyssaria default balance” without forking code.

## Direction (target)

Add one **authoritative config file** for cross-cutting game parameters, loaded like other default pack YAML:

**Suggested path:** `src/config/default/yaml/game.yaml`  
**Loader:** `src/config/default/loaders/game.ts` → `defaultGameConfig` (name TBD)

Domain content (monsters, items, map, quests) **stays** in existing files. `game.yaml` holds **engine-level** defaults and curves that many systems share.

### What belongs in `game.yaml` (first slice)

| Section | Examples (illustrative) | Consumers today |
| --- | --- | --- |
| **`character.leveling`** | `maxLevel`, `baseExp`, `expConst` | `applyExpGain`, `expRequiredForLevel`, Character page EXP bar, [001](001-achievement-system.md) level achievements |
| **`character.starting`** | Base `name` default?, `level: 1`, starting attributes, base HP/ATK/DEF/speed/resource scalars (`baseHp`, `hpConst`, …) | `createInitialCharacter`, `recalculateCharacterCombatStats` baselines |
| **`character.levelUp`** | Primary/secondary attribute growth per level | `growAttributesForLevelUp` |
| **`character.travel`** | Default `baseTravelSpeed` (squares/hour before gear) | Travel duration, character stats |
| **`inventory`** | `slotCount`, `starterGold` (normal new game) | `inventorySlotCount`, `createEmptyInventoryState` / starter helpers |
| **`combat` (optional v1)** | Global crit floor, attack speed baseline — only if still hardcoded in `createInitialCharacter` | Battle sim, character creation |

**Out of scope for this file (keep where they are):**

- Per-monster EXP, per-quest EXP, per-gather EXP → stay on those entities.
- Class/subclass definitions → `classes.yaml` / `skillTrees.yaml`.
- Profession **per-id** curves → `professions.yaml` (optional later: `game.yaml` documents shared formula or default profession curve template — **to be decided**).
- Dev toggles (`starterInventoryEnabled`, `persistEnabled`) → stay in `src/app/` as build/dev flags, not world pack.

### Illustrative YAML

```yaml
# game.yaml (illustrative)
character:
  leveling:
    maxLevel: 100
    baseExp: 100
    expConst: 1.1
  starting:
    attributes: 15          # all STR/STA/INT/DEX at level 1
    baseHp: 100
    hpConst: 1.05
    baseAtk: 10
    atkConst: 1.05
    lowAtk: 0.8
    highAtk: 1.2
    baseDef: 0
    defConst: 1.05
    baseSpeed: 800
    baseTravelSpeed: 10
    resourceConst: 1.05
    # …other baselines currently in createInitialCharacter
  levelUp:
    primaryAttributeGrowth: 3
    secondaryAttributeGrowth: 2
inventory:
  slotCount: 100
  starterGold: 10000        # normal new game / dev starter path — clarify vs empty start
```

### Runtime model

**Authoritative at new game:** `createInitialCharacter` and `createEmptyInventoryState` read **`defaultGameConfig`**, not magic numbers in `lib/`.

**Saved characters:** Today `baseExp` and `expConst` persist on the character blob. Options (**pick one in implementation**):

1. **Config is source of truth** — character stores only `level` and `exp`; curve params always read from loaded `game.yaml` (simplest for balance patches).
2. **Snapshot on create** — copy curve params onto character at creation so old saves keep their curve until migrated.
3. **Hybrid** — `maxLevel` always from config; `baseExp`/`expConst` snapshot (**to be decided**).

Enforce **`maxLevel`** in `applyExpGain` / `applyCharacterExpGain`: no level-ups past cap; optionally clamp EXP display.

**Migration:** On persist load, if save predates `game.yaml`, use current config for missing fields; document in persist sanitize (**no silent level-down**).

### Parsing and validation

- Parser in `src/lib/game/parseGameConfig.ts` (or `src/lib/config/`) with Vitest fixtures.
- Validate positive integers, sensible `expConst > 0`, `maxLevel >= 1`, `slotCount >= 1`.
- Export typed `GameConfig` from `src/types/game/`.

### Docs and architecture

- Update [architecture.md](../architecture.md) config table: `game.yaml` + loader.
- When shipped, add bullets to [01-character.md](../features/01-character.md) / [05-inventory.md](../features/05-inventory.md) only if player-visible text changes (e.g. showing max level).

## Layers (when implemented)

| Layer | Role |
| --- | --- |
| `game.yaml` | Global balance parameters |
| `loaders/game.ts` | Build-time load, `defaultGameConfig` |
| `src/lib/game/` | Parse, validate, helpers (`getCharacterExpRequired`, `isAtMaxLevel`) |
| `createInitialCharacter`, inventory starters, `applyExpGain` | Read config instead of constants |
| `persist` | Optional migration/sanitize for curve fields |
| Tests | Parser tests; update `createInitialCharacter`, `applyExpGain`, starter inventory tests |

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Filename | `game.yaml` vs `gameConfig.yaml` vs `settings.yaml` (avoid clash with player Settings page) |
| Per-save vs global curve | See runtime model above |
| Starter gold | 10k only when `starterInventoryEnabled` vs always for new games |
| Profession curve | Unify formula reference in `game.yaml` without moving all profession rows |
| Content packs | Second pack overrides `game.yaml` only; document loader swap pattern |
| UI | Show `maxLevel` on Character page? EXP bar at cap? |

## Suggested implementation order

1. **Schema + loader** — `game.yaml` with leveling + inventory slice; parse tests.
2. **Wire creation paths** — `createInitialCharacter`, `inventorySlotCount`, starter gold.
3. **Wire leveling** — `maxLevel` cap; decide persisted `baseExp`/`expConst` policy.
4. **Move growth/attribute constants** — replace `startingAttributeValue.ts` / `primaryAttributeGrowth.ts` with config reads or thin re-exports from loader.
5. **Persist + migration** — sanitize old saves; Vitest persist fixtures.
6. **Docs** — architecture, optional feature doc if max level is shown.

## Related docs

- [v1-plans.md](../v1-plans.md) — config-driven world packs
- [architecture.md](../architecture.md) — `src/config/default/` layout
- [001-achievement-system.md](001-achievement-system.md) — level-based achievements need a defined `maxLevel`
- [professions.yaml](../../src/config/default/yaml/professions.yaml) — parallel leveling curves today

## Why change

One **game.yaml** makes the highest-impact balance visible and editable without code changes, aligns with “config defines the world,” and gives future packs a clear hook for Nyssaria vs modded worlds. **`maxLevel` and EXP curve** in particular are prerequisites for sensible achievements, goal-based queueing, and UI copy.