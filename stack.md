# Stack

Tech choices and project layout for Realms of Nyssaria. Use this when initializing the app and when adding dependencies.

## Core stack

| Layer | Choice |
| --- | --- |
| App shell | Vite + React + TypeScript |
| Styling | Tailwind CSS |
| State | Redux Toolkit + React-Redux |
| Persistence | `localStorage` first (redux-persist or a thin custom sync). Cloud sync is future work, not required for v1. |
| Game data | JSON config packs. The engine reads configs; the UI must not hardcode world rules. |

### Redux conventions

- Feature folders with single-file logic where practical
- Put as much logic as possible in reducers
- Model actions as domain events (e.g. `character/leveledUp`), not setters
- Prefer many small `useSelector` calls over one large object selector
- Name selectors as `selectThing`
- Keep form UI state out of Redux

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

## Proposed folder structure

Scalable layout that separates the config-driven engine from React UI and Redux:

```text
src/
  app/                 # store, providers, router shell
  features/            # Redux feature slices (character, map, battle, inventory, quests, professions, library, actionQueue)
  engine/              # pure game logic: travel, crafting timers, battle resolution → timed action arrays
  config/              # default world JSON pack(s): map, monsters, spells, gear, professions, quests
  components/          # shared presentational UI
  pages/               # route-level screens (Map, Character, Battle, etc.)
  lib/                 # localStorage helpers, time utils, unlock/discovery helpers
  types/               # shared TS types for config + runtime state
public/assets/         # images for locations/monsters/gear (overridable per config pack later)
```

### Why this shape

- **`engine/`** stays pure and testable: it consumes config + current state and produces outcomes (including timestamped battle action arrays). No React imports.
- **`features/`** owns Redux slices and connects engine results to UI state.
- **`config/`** holds multi-file JSON world packs so alternate worlds (monsters, map, art) can ship without forking the engine.
- **`pages/` + `components/`** stay presentation-focused; world rules live in config + engine.
