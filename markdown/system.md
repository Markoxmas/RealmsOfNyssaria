# Realms of Nyssaria — System context

Use this document as the primary project context for AI assistants working on Realms of Nyssaria. Treat this file plus the live codebase as the source of truth for how the project is structured and how to navigate it.

Realms of Nyssaria is an idle RPG: a character travels a map, queues timed actions, and progresses while offline. Player progress is stored in `localStorage` (single-player; anti-cheat is out of scope).

## Core stack

| Layer | Choice |
| --- | --- |
| App shell | Vite + React + TypeScript |
| Styling | Tailwind CSS |
| Routing | `react-router-dom` |
| State | Redux Toolkit + React-Redux |
| Persistence | Custom `localStorage` sync (flag-gated for development) |
| Game data | YAML config packs under `src/config/default/` |

### Redux conventions

- Feature folders with single-file logic where practical
- Put as much logic as possible in reducers
- Model actions as domain events (e.g. `quests/questAccepted`), not setters
- Prefer many small `useSelector` calls over one large object selector
- Name selectors as `selectThing`
- Keep form UI state out of Redux
- Use thunks / listeners for async or multi-slice orchestration
- One component, function, reducer, or type per file; split files above ~300 lines

## Supply-chain policy (package age)

To reduce risk from fresh compromised releases, **install or update packages only if they were published at least 7 days ago**.

Required when initializing the project and whenever adding or upgrading dependencies:

1. Compute a cutoff date of **today minus 7 days** (UTC).
2. Install with a “published before” constraint so npm refuses newer releases.

Example with npm:

```bash
# Replace the date with (today UTC - 7 days), e.g. 2026-07-11
npm install <package> --before=2026-07-11
```

For Vite scaffolding or bulk installs, prefer resolving versions that satisfy the same age rule (pin versions known to be ≥7 days old, or use `--before` / equivalent tooling). Document the cutoff date used in the PR or commit notes when initializing.

Equivalent workflows for pnpm/yarn are fine as long as the **≥7 day** rule is enforced.

## Folder structure

```text
src/
  app/                 # store, providers, router shell; flags like persistEnabled / devFeaturesEnabled
  features/            # Redux feature slices (character, map, tasks, inventory, professions, quests)
  config/              # default world pack: yaml/ content + loaders/ TypeScript loaders
  components/          # presentational UI grouped by domain (see below)
  pages/               # route-level screens
  lib/                 # pure helpers (battle sim, inventory math, persist, parsing helpers)
  types/               # shared TS types for config + runtime state
  dev/                 # developer-only tools (gated by app/devFeaturesEnabled.ts)
public/assets/         # images for map tiles, items, icons
markdown/
  system.md            # this file — project system prompt / stack context
  version_plans/       # version feature overviews (e.g. v1-0.md)
```

### Dev tools (`src/dev/`)

Developer-only UI and Redux live under `src/dev/` with the same layout as the main app (`features/`, `components/`, `pages/`, `lib/`, `types/`). Routes and nav entries are shown only when `devFeaturesEnabled` in `src/app/devFeaturesEnabled.ts` is `true`.

Game rules and content live in **YAML configs** and **pure helpers in `lib/`**. The UI should not hardcode world balance. Battle resolution, crafting limits, and similar logic live under `src/lib/`.

### Config pack layout (`src/config/default/`)

```text
default/
  yaml/                # world content
    currency.yaml
    crafting.yaml
    monsters.yaml
    dungeons.yaml
    professions.yaml
    quests.yaml
    map.yaml
    items/             # multiple item packs loaded by loaders/items.ts
    mapParts/          # one YAML per map part id, loaded by loaders/mapParts.ts
  loaders/             # TypeScript loaders (name matches yaml file or folder)
    currency.ts
    crafting.ts
    items.ts
    monsters.ts
    dungeons.ts
    professions.ts
    quests.ts
    map.ts
    mapParts.ts
```

Loader naming: a single YAML file gets a matching `.ts` loader (`currency.yaml` → `currency.ts`). A folder of related YAML files gets a loader named after the folder (`items/`, `mapParts/`).

### `components/` domains

| Domain | Folder | Contents |
| --- | --- | --- |
| Character | `components/character/` | HP/EXP bars, equipment, stats |
| Tasks | `components/tasks/` | Task queue cards, progress sync |
| Map | `components/map/` | Map parts, tiles, place markers, nav arrows |
| Inventory | `components/inventory/` | Slots, gold, pagination |
| Professions | `components/professions/` | Gathering and crafting UI (including recipes) |
| Quests | `components/quests/` | Quest lists, assignments, rewards |
| Battle | `components/battle/` | Combat UI, monster battle forms, battle loot modal |
| Bosses | `components/bosses/` | Boss attack forms (respawn-gated) |
| Dungeons | `components/dungeons/` | Dungeon run queue forms |
| Items | `components/items/` | Shared item cells, tooltips, tier badges, loot stack cells |

Shared chrome (`AppShell`, `MainNav`, `AmountStepper`, etc.) stays at `components/` root.

## Main features (nav)

These match the in-app main menu:

1. **Character** — class, attributes, combat stats, HP/EXP, equipment slots
2. **Tasks** — timed action queue (gather, craft, battle, dungeon, boss); offline catch-up via timestamps
3. **Map** — grid of map parts; places open location task selection
4. **Inventory** — item slots, stacking, gold
5. **Professions** — gathering and crafting skills, levels, recipes
6. **Quests** — accept / progress / complete; kill, gather, craft, collect assignments
7. **Book of Knowledge** — route and page shell under `pages/BookOfKnowledgePage.tsx`

When `devFeaturesEnabled` is on, the nav also includes **Map Builder**.

## Config-driven content

World packs live as YAML under `src/config/default/yaml/`. Loaders under `src/config/default/loaders/` parse and validate into typed objects (import via `@/config/default/loaders/<name>`).

## Keeping this file current

If a change in the codebase alters how the project is structured or how someone should navigate it (folders, stack choices, conventions, nav features, config layout), update this file so it still describes the current state of the app. Only update when that reflection is necessary — do not document planned work or historical decisions that no longer apply.
