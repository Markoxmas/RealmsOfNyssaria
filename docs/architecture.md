# Architecture

How Realms of Nyssaria is organized: repository layout, layers inside `src/`, and how config-driven rules flow into the app.

## Design principles

1. **Config defines the world** — Monsters, map, items, quests, professions, and balance live in YAML under `src/config/default/yaml/`. The UI must not hardcode world rules.
2. **Pure logic in `lib/`** — Battle simulation, task building, inventory math, parsing, and persistence helpers live in `src/lib/` with no React imports.
3. **State in Redux** — Runtime progress (character, map position, task queue, inventory, quests, bosses, etc.) lives in `src/features/` slices.
4. **UI reads state and config** — `pages/` and `components/` render and dispatch events; they do not embed game formulas.

There is no separate `src/engine/` package: simulation and rules are implemented under `src/lib/` (especially `lib/battle/`, `lib/tasks/`, `lib/professions/`).

## Repository layout

```text
/
  AGENTS.md              # Agent entry point (this repo’s doc/skill index)
  README.md              # Project overview, setup, npm security policy
  docs/                  # Project documentation (architecture, tech-stack, features/, history/, …)
  markdown/              # Legacy/auxiliary docs (e.g. system.md, version_plans/)
  .cursor/skills/        # Cursor agent skills
  public/assets/         # Static images (map tiles, item icons)
  src/                   # Application source
  index.html             # Vite entry
```

### Static assets

| Path | Purpose |
| --- | --- |
| `public/assets/mapAssets/` | Map tile PNGs referenced from map part YAML |
| `public/assets/items/` | Item/equipment icons referenced from item config |
| `public/assets/skills/` | Skill icons referenced from skills config |

## Layer diagram

```text
  yaml/ + loaders/          lib/ (pure)              features/ (Redux)
        │                        │                         │
        └──────── parse ─────────┼── simulate / build ─────┤
                                 │                         │
                                 └─────────────────────────┼──► pages/ + components/
                                                           │
                                              persist/ ◄───┘ (localStorage, when enabled)
```

Loaders import YAML at build/load time into typed objects. Reducers and helpers consume those types plus current state to produce the next state. React views subscribe via `useAppSelector` and dispatch domain actions.

## `src/app/`

Global shell, not feature gameplay.

| Module | Role |
| --- | --- |
| `store.ts` | Redux store and reducer registration |
| `hooks.ts` | Typed `useAppDispatch` / `useAppSelector` |
| `router.tsx` | Route definitions |
| `persistEnabled.ts` | Enable/disable `localStorage` persistence (character, inventory, professions, skills, settings, tasks, quests, bosses, shops, map UI) |
| `devFeaturesEnabled.ts` | Enable/disable dev-only routes (Map Builder) |
| `starterSkillPointsEnabled.ts` | Dev default of 20 starting skill points |
| `starterMageCombatReadyEnabled.ts` | Dev default: Dark Mage, Arcane Bolt learned + in loadout slot 1 |

Entry: `src/main.tsx` → `App.tsx` (router). Main menu labels/routes: `src/lib/mainNavItems.ts`.

## `src/config/default/`

Default world pack.

```text
default/
  yaml/
    classes.yaml          # classes, subclasses, per-class starting baselines & level-up attribute growth
    skins.yaml
    currency.yaml
    crafting.yaml
    monsters.yaml
    skills.yaml
    skillTrees.yaml
    shops.yaml
    dungeons.yaml
    professions.yaml
    quests.yaml
    chests.yaml           # loot tables for chest items (itemId → weighted rolls)
    mounts.yaml
    game.yaml             # global balance: character leveling, ratingPerPercent (secondary stat conversion), inventory slotCount, travel terrain times
    map.yaml
    items/              # equipment.yaml, consumables.yaml, chest-items.yaml, profession-items.yaml, quest-items.yaml, …
    mapParts/           # one YAML per part id (e.g. verdant-marches.yaml)
  loaders/
    classes.ts
    skins.ts
    currency.ts
    crafting.ts
    items.ts            # merges items/*.yaml
    chests.ts           # parses chests.yaml; validates chest item loot tables
    monsters.ts
    skills.ts
    skillTrees.ts
    shops.ts
    dungeons.ts
    professions.ts
    quests.ts
    mounts.ts
    game.ts
    map.ts
    mapParts.ts         # loads mapParts/*.yaml
```

**Loader naming:** one YAML file → `loaders/<name>.ts`. A folder of YAML files → loader named after the folder (`items/`, `mapParts/`).

Import pattern: `@/config/default/loaders/<name>`.

## `src/features/`

Redux slices and closely related orchestration (one domain per folder).

| Folder | State / behavior |
| --- | --- |
| `character/` | Stats, HP/EXP, equipment, chosen subclass |
| `map/` | Current map part coordinates |
| `tasks/` | Timed queue: gather, craft, battle, dungeon, boss |
| `inventory/` | Slots, stacking, gold |
| `upgrade/` | Equipment chosen on the Upgrade screen (socketing/enchanting flow) |
| `professions/` | Profession XP; craft queue helpers |
| `quests/` | Accept, progress, complete |
| `skills/` | Five-slot combat skill loadout and skill-tree ranks |
| `shops/` | Merchant stock, last refresh date, and bought slots per map place |
| `bosses/` | Boss defeat and respawn timers |

## `src/lib/`

Domain-grouped pure functions (mirror subfolders under `src/types/`).

| Area | Examples |
| --- | --- |
| `battle/` | `simulateBattle`, skill timing/priority, damage, drops, battle view state |
| `character/` | Stat formulas, leveling, equip rules |
| `tasks/` | Build tasks, progress, queue timing |
| `inventory/` | Add/remove items, stack rules; `items/instantiateItemFromTemplate` clones config into runtime slot objects |
| `map/` | Parse map YAML, navigation grid, A* shortest-time travel |
| `mounts/` | Mount config parse, owned-mount travel bonuses |
| `shops/` | Parse shop YAML, roll slot stock, decide refresh dates, look up slot gold cost |
| `skills/` | Parse skills and skill trees, loadout drops, known-skill unlocks, tree stat bonuses, tree layout |
| `monsters/`, `dungeons/`, `quests/`, `professions/`, `items/`, `currency/` | Config parsing and domain rules |
| `persist/` | Load/save/validate persisted snapshot |

## `src/types/`

Shared TypeScript types for config shapes and runtime state, aligned with `lib/` and `features/` domains.

## `src/pages/`

Route-level screens.

```text
pages/
  CharacterPage.tsx
  InventoryPage.tsx
  BookOfKnowledgePage.tsx
  map/MapPage.tsx
  tasks/TasksPage.tsx
  tasks/PlaceTasksPage.tsx      # activities at a map place
  map/ShopPage.tsx              # merchant stock at a place
  tasks/BattlePage.tsx
  professions/ProfessionsPage.tsx
  quests/QuestsPage.tsx
  quests/QuestPage.tsx
  skills/SkillsPage.tsx
```

## `src/components/`

Presentational UI by gameplay domain. Shared chrome at `components/` root: `AppShell`, `MainNav`, `NavLinkItem`, `AmountStepper`.

| Folder | Focus |
| --- | --- |
| `character/` | Bars, equipment, stats, equip modal |
| `tasks/` | Queue rows, progress, loot/craft sync |
| `map/` | Parts, tiles, place markers, nav |
| `shops/` | Shop slot grid, gold costs, buy button, and force-refresh control |
| `inventory/` | Grid, pagination, gold amount and gold marker |
| `professions/` | Cards, gather/craft forms, recipes |
| `quests/` | Lists, assignments, rewards |
| `battle/` | Combat UI, monster forms, loot modal |
| `bosses/`, `dungeons/` | Boss/dungeon task forms |
| `bookOfKnowledge/` | Book tabs, map region guide panels |
| `items/` | Tooltips, tier badges, loot cells |
| `skills/` | Subclass picker, skill tree graph, learned catalog, loadout bar, tooltips |
| `upgrade/` | Upgrade screen equipment slot and picker modal |

## `src/dev/`

Developer-only tools (same internal layout: `components/`, `features/`, `pages/`, `lib/`, `types/`). Shipped example: **Map Builder** for authoring `mapParts` YAML. Wired only when `devFeaturesEnabled` is `true`.

## In-app feature map (main nav)

Matches `mainNavItems` routes:

1. **Character** — attributes, combat stats, HP/EXP, equipment  
2. **Skills** — subclass picker, skill tree unlocks, learned catalog, five-slot skill loadout, and three consumable slots (`/skills`)  
3. **Tasks** — action queue and offline catch-up via timestamps  
4. **Map** — multi-part world; places open task selection  
5. **Companions** — pets loadout and owned-mount catalog (`src/features/pets/`, `src/features/mounts/`, `src/pages/companions/`, `/companions`)  
6. **Inventory** — items and gold  
7. **Upgrade** — pick worn or inventory equipment for gemming/enchanting  
8. **Professions** — gathering/crafting levels and recipes  
9. **Quests** — kill, gather, craft, collect assignments  
10. **Achievements** — config-driven milestones on the Character page **Achievements** tab (`achievements.yaml`, `src/features/achievements/`, `src/pages/character/AchievementsTabPanel.tsx`, `/character?tab=achievements`)  
11. **Reputation** — faction standing on the Character page **Reputation** tab (`reputations.yaml`, `src/lib/reputation/`, `src/features/reputation/`, `src/pages/character/ReputationTabPanel.tsx`, `/character?tab=reputation`; grants from quests/kills not wired yet)  
12. **Book of Knowledge** — tabbed config guide (`src/lib/bookOfKnowledge/`, Map tab complete)  
13. **Settings** — combat consumable auto-use thresholds (`src/features/settings/`, `/settings`)  

With dev flag: **Map Builder**.

## Related docs

- [features/](features/) — per–nav-item user behavior (update when player-facing features change)  
- [../README.md](../README.md) — setup, scripts, npm **7-day** install policy (supply-chain security)  
- [tech-stack.md](tech-stack.md) — libraries, Redux summary, npm policy, coding file rules  
- [v1-plans.md](v1-plans.md) — v1 product scope (compare with [history/](history/) for what shipped)  
- [../AGENTS.md](../AGENTS.md) — agent entry point: when to read docs and skills  
- [.cursor/skills/](../.cursor/skills/) — workflows (`implement-feature`, `commit-history-summary`, `write-tests`) and code guides (`react-code`, `redux-code`)  
- `markdown/system.md` — legacy combined context (prefer updating `docs/` over time)  
