# Realms of Nyssaria

A **single-player idle RPG** in the browser: plan timed actions (travel, gather, craft, fight), progress while offline, and grow your character through YAML-driven world config. The client is **React + Redux**; game rules and content live in **`src/config/default/yaml/`**, with simulation logic in **`src/lib/`**.

**Product direction:** [docs/v1-plans.md](docs/v1-plans.md)  
**Architecture & stack:** [docs/architecture.md](docs/architecture.md), [docs/tech-stack.md](docs/tech-stack.md)  
**Agents / Cursor:** [AGENTS.md](AGENTS.md)

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended) with **npm**

## Setup

1. Clone the repository and open it locally.

2. **Supply-chain policy:** only install dependencies whose published versions are **at least 7 days old**. This reduces exposure to freshly compromised npm releases. Compute **today (UTC) minus 7 days** and pass it to npm as `--before=YYYY-MM-DD`.

   ```bash
   # Example: if today is 2026-11-01 UTC, use 2026-10-25
   npm install --before=2026-10-25
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

   Open the URL Vite prints (usually `http://localhost:5173`).

When **adding or upgrading** a package, use the same rule:

```bash
npm install <package> --before=YYYY-MM-DD
```

Replace `YYYY-MM-DD` with your cutoff (UTC today − 7 days). Full policy: [docs/tech-stack.md](docs/tech-stack.md#supply-chain-policy-package-age).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development (Vite) |
| `npm run build` | Typecheck + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint |
| `npm test` | Run Vitest once |
| `npm run test:watch` | Vitest watch mode |

## Project layout (brief)

- `src/config/default/yaml/` — world data (monsters, map, items, quests, …)  
- `src/lib/` — pure game logic (battle, tasks, inventory, …)  
- `src/features/` — Redux state  
- `src/pages/`, `src/components/` — UI  
- `docs/` — documentation and [commit history](docs/history/)

Legacy notes may still exist under `markdown/`; prefer `docs/` for current reference.
