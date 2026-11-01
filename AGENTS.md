# Agent guide — Realms of Nyssaria

This file is the **entry point for Cursor agents** working in this repository. It is kept short on purpose: it tells you **what exists**, **where it lives**, and **when to read it**. Do not duplicate full architecture or style guides here—open the linked files when the task needs them.

## Defaults (every session)

- **Do not `git commit`, `git push`, or amend** unless the user explicitly asks after review.
- **World rules belong in YAML** under `src/config/default/yaml/`, not hardcoded in React.
- **Pure game logic** lives in `src/lib/` (no React imports). **Runtime progress** lives in Redux `src/features/`.
- When adding or upgrading **npm packages**, enforce the **≥7 day publish age** rule ([docs/tech-stack.md](docs/tech-stack.md)) to reduce supply-chain / compromised-release risk. Same rule for humans: [README.md](README.md).

## Documentation map (`docs/`)

| File | Read when |
| --- | --- |
| [README.md](README.md) | Onboarding, local setup, npm scripts, **7-day install policy** (security). |
| [docs/architecture.md](docs/architecture.md) | You need folder layout, layers (config → `lib/` → Redux → UI), routes, or where to put new code. **Read before implementing** most features. |
| [docs/tech-stack.md](docs/tech-stack.md) | You need stack versions, npm scripts, Redux naming conventions, file-size rules, or dependency policy. |
| [docs/v1-plans.md](docs/v1-plans.md) | You need **product intent** for v1 (map, queue, battle, gear, quests, library). Compare with shipped work via history. |
| [docs/history/](docs/history/) | You want **what already shipped** commit-by-commit, or context for how a similar feature was built. Skim recent `NNN-*.md` files; do not load all 50+ unless backfilling history. |

Legacy (prefer `docs/`): `markdown/system.md` and related files may still exist; update `docs/` when you change structure materially.

## Skills map (`.cursor/skills/`)

Skills are **workflows and deep dives**. Cursor loads them when the description matches the task; **you should still open the skill file** when doing that kind of work—do not rely on this summary alone.

| Skill | Path | Use when |
| --- | --- | --- |
| **implement-feature** | [.cursor/skills/implement-feature/SKILL.md](.cursor/skills/implement-feature/SKILL.md) | User asks to **build or extend** game functionality. Follow all phases: context → implement → test/lint/build loop → optional doc updates → `docs/history/` entry → handoff **without commit**. |
| **commit-history-summary** | [.cursor/skills/commit-history-summary/SKILL.md](.cursor/skills/commit-history-summary/SKILL.md) | Writing or backfilling **`docs/history/NNN-slug.md`**, or documenting what a commit did. Uses **rolling hash** rule (latest file has empty hash). Examples: [examples.md](.cursor/skills/commit-history-summary/examples.md). |
| **react-code** | [.cursor/skills/react-code/SKILL.md](.cursor/skills/react-code/SKILL.md) | Authoring or reviewing **`src/pages/`**, **`src/components/`**, hooks, effects, event handlers. |
| **redux-code** | [.cursor/skills/redux-code/SKILL.md](.cursor/skills/redux-code/SKILL.md) | Authoring or reviewing **slices**, actions, selectors, persistence, `useAppSelector` / dispatch patterns in **`src/features/`**. |

## Recommended flows

### Implement a feature or user story

1. Open **implement-feature** skill and follow it end-to-end.
2. Phase 1 docs: **architecture**, **tech-stack**, **v1-plans** (relevant sections only).
3. While coding: **react-code** for UI, **redux-code** for state.
4. Verify: `npm test` (add Vitest if missing per skill), `npm run lint`, `npm run build`.
5. End with **commit-history-summary** (new `docs/history/NNN-….md`, fill hash on previous file from `git rev-parse --short HEAD`).
6. Summarize for the user; leave changes **uncommitted**.

### Document commits only (no feature work)

1. Open **commit-history-summary** skill.
2. Use `git log` / `git show` for facts; never invent hashes.
3. Do not commit unless the user asks.

### UI-only or Redux-only tweak

1. Skim **architecture** if unsure which layer owns the change.
2. Apply **react-code** and/or **redux-code** as appropriate.
3. Run lint/build (and tests if behavior changed).
4. Add a history entry only if the user expects a logged commit or you finished a feature-sized change per **implement-feature**.

### “What’s left for v1?” / gap analysis

1. Read **v1-plans.md**.
2. Skim **docs/history/** (recent entries + search by topic).
3. Explore `src/config/default/yaml/` and main nav in **architecture** for current surfaces.

## Cross-links (maintenance)

When you **materially** change structure or agent workflow, update:

- **README.md** — setup steps or install/security policy  
- **architecture.md** — new folders, nav, config types  
- **tech-stack.md** — new tools, scripts, stack rules  
- **v1-plans.md** — scope changes  
- **This file (AGENTS.md)** — new docs, skills, or flows  
- **implement-feature** Phase 4 table — if new doc types appear  

Keep **AGENTS.md** as an index, not a second architecture doc.

## Quick checklist (feature handoff)

```text
- [ ] Right docs/skills read for the task (not everything every time)
- [ ] Change in correct layer (yaml / lib / features / UI)
- [ ] npm test + lint + build pass
- [ ] docs/history NNN added if feature workflow; prior hash filled
- [ ] No git commit unless user asked
```
