# Tech stack

Technology choices and development conventions for Realms of Nyssaria.

## Application stack

| Layer | Choice |
| --- | --- |
| Build / dev server | [Vite](https://vite.dev/) |
| UI | [React](https://react.dev/) 19 + [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) 4 (`@tailwindcss/vite`) |
| Routing | [React Router](https://reactrouter.com/) (`react-router-dom`) |
| State | [Redux Toolkit](https://redux-toolkit.js.org/) + [React-Redux](https://react-redux.js.org/) |
| Config parsing | [YAML](https://eemeli.org/yaml/) (`yaml` package) |
| Persistence | Custom `localStorage` sync (see `src/lib/persist/`; gated by `src/app/persistEnabled.ts`) |
| Game data | YAML packs under `src/config/default/yaml/`, loaded via `src/config/default/loaders/` |

## Tooling

| Tool | Role |
| --- | --- |
| `tsc -b` | Typecheck (project references in `tsconfig*.json`) |
| `oxlint` | Lint (`npm run lint`) |
| [Vitest](https://vitest.dev/) | Unit / integration tests (`npm test`; config in `vite.config.ts`, types in `tsconfig.vitest.json`) |
| `@/` path alias | Maps to `src/` (Vite + TypeScript) |

## npm scripts

```bash
npm run dev      # Vite dev server
npm run build    # tsc -b && vite build
npm run preview  # Preview production build
npm run lint     # oxlint
npm test         # vitest run
npm run test:watch  # vitest watch
```

## Redux conventions

- Feature folders with single-file logic where practical (`src/features/`).
- Put as much logic as possible in reducers.
- Model actions as **domain events** (e.g. `quests/questAccepted`), not setters.
- Prefer many small `useSelector` calls over one large object selector.
- Name selectors `selectThing`.
- Keep form UI state out of Redux.
- Use thunks / listeners for async or multi-slice orchestration.
- One component, function, reducer, or type per file; split files above ~300 lines.

## Supply-chain policy (package age)

To reduce **security risk from compromised or malicious npm releases**, **install or update packages only if they were published at least 7 days ago**. Recent publishes are more likely to be flagged before you adopt them; this project treats a 7-day window as a minimum bar for humans and agents.

When adding or upgrading dependencies:

1. Compute a cutoff date of **today minus 7 days** (UTC).
2. Install with a “published before” constraint so npm refuses newer releases.

Example:

```bash
# Replace the date with (today UTC - 7 days), e.g. 2026-10-25
npm install <package> --before=2026-10-25
```

For a fresh clone, run `npm install --before=YYYY-MM-DD` with the same cutoff (see [README.md](../README.md)). For bulk installs, pin versions known to satisfy the same rule or use `--before`. Document the cutoff date used in the PR or commit notes. Equivalent workflows for pnpm/yarn are fine as long as the **≥7 day** rule is enforced.

## Runtime model (brief)

Single-player idle RPG: progress is driven by a **timed action queue** and **`localStorage`** when persistence is enabled. Cloud sync and server-side anti-cheat are out of scope for the current client-only design.

For folder layout and how config, `lib/`, Redux, and UI connect, see [architecture.md](architecture.md). For v1 intent vs current code, see [v1-plans.md](v1-plans.md) and [history/](history/).

**Deeper conventions (read when authoring UI or Redux):**

- [.cursor/skills/react-code/SKILL.md](../.cursor/skills/react-code/SKILL.md) — Rules of React + project UI habits  
- [.cursor/skills/redux-code/SKILL.md](../.cursor/skills/redux-code/SKILL.md) — Redux Style Guide + RTK patterns for this repo  

Agent workflow index: [AGENTS.md](../AGENTS.md).
