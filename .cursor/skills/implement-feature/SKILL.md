---
name: implement-feature
description: >-
  End-to-end feature workflow for Realms of Nyssaria: read project docs and
  v1 plans, implement, add tests and run until green, update docs/skills only
  when structure or conventions change materially, write docs/history entry,
  never git commit. Use when implementing a feature, task, or user story in
  this repo.
---

# Implement a feature

Follow this workflow when the user asks you to build or extend game functionality. **Do not `git commit`** unless the user explicitly asks after review. See [AGENTS.md](../../../AGENTS.md) for how this skill fits the rest of project docs.

## Phase 1 — Gather context (before coding)

Read enough to avoid wrong layers and duplicate work.

**Always read (skim, then deep-read relevant sections):**

| Doc | Why |
| --- | --- |
| [docs/architecture.md](../../../docs/architecture.md) | Folders, config vs `lib/` vs Redux vs UI |
| [docs/tech-stack.md](../../../docs/tech-stack.md) | Stack, Redux conventions, npm age policy |
| [docs/v1-plans.md](../../../docs/v1-plans.md) | Big-picture product intent for v1 |

**Then explore the codebase:**

- Find existing slices, pages, and `lib/` helpers for the same domain.
- Open related YAML under `src/config/default/yaml/` if the feature is content-driven.
- Skim nearest `docs/history/` entries for how similar work was done (optional).

**Clarify scope** if the request is ambiguous: one vertical slice (config + lib + slice + UI) beats a partial hook with no user-visible result.

**Constraints to respect:**

- World rules in **YAML**, not hardcoded in components.
- Pure logic in **`src/lib/`** (no React imports).
- Redux: domain events, small selectors, logic in reducers where practical (see tech-stack).
- Match existing naming and file layout (one main export per file).

**While coding UI or Redux**, read the matching skill (do not rely on memory alone):

- [react-code/SKILL.md](../react-code/SKILL.md) — `src/pages/`, `src/components/`, hooks  
- [redux-code/SKILL.md](../redux-code/SKILL.md) — `src/features/`, store, selectors, persistence  

## Phase 2 — Implement

1. Plan the smallest correct change (types → lib → config if needed → features → UI).
2. Implement following [docs/architecture.md](../../../docs/architecture.md).
3. Wire routes/nav only when the feature needs a new screen or entry point.
4. Run **`npm run lint`** and fix issues before moving to tests.

If adding npm packages, follow the **≥7 day publish age** security policy in [docs/tech-stack.md](../../../docs/tech-stack.md) and [README.md](../../../README.md).

## Phase 3 — Tests and verification loop

**Write tests** for the behavior you added or changed. Prefer testing **`src/lib/`** (battle, tasks, inventory, parsers) where logic is pure. Add component tests only when UI logic is non-trivial and hard to cover via lib.

**Test runner:**

- If `package.json` has a `"test"` script, use it.
- If there is **no** test setup yet, add **Vitest** (fits Vite): `vitest` devDependency, `"test": "vitest run"` and `"test:watch": "vitest"`, config as needed. Place tests as `*.test.ts` next to the module or under a colocated `__tests__/` folder—match whichever pattern already exists in the repo once introduced.

**Run the full check suite every iteration until green:**

```bash
npm test
npm run lint
npm run build
```

If **`npm test`** fails: fix code or tests, then run **all three commands again**. Repeat until they pass. Do not skip `build`—TypeScript must compile.

Do not leave failing tests or a broken build for the user to discover.

## Phase 4 — Update docs and skills (only when warranted)

**Default: do not edit docs or skills** for small bugfixes, content-only YAML, or localized UI tweaks.

**Update when something material changed**, for example:

| Change | Update |
| --- | --- |
| New top-level folder, nav area, or config file type | [docs/architecture.md](../../../docs/architecture.md) |
| New library, test runner, or Redux/stack rule | [docs/tech-stack.md](../../../docs/tech-stack.md) |
| v1 scope delivered or re-scoped | [docs/v1-plans.md](../../../docs/v1-plans.md) or a short note in architecture |
| New repeatable agent workflow | New or updated skill under `.cursor/skills/` |

Keep edits minimal and factual—reflect **current** state, not future plans.

## Phase 5 — History log (before handoff)

Document the work for the **upcoming** user commit using the **commit-history-summary** skill:

1. Read [.cursor/skills/commit-history-summary/SKILL.md](../commit-history-summary/SKILL.md).
2. Determine next index: highest `docs/history/NNN-*.md` + 1 (or match commit count if backfilling).
3. **`git rev-parse --short HEAD`** → set that hash on the **previous** history file if its **Commit:** line is still missing a hash.
4. Add **`docs/history/NNN-slug.md`** for this work with **empty** hash on the **Commit:** line (date + intended commit subject the user will use later).
5. **Do not** `git commit`—the user reviews and commits manually.

Suggested subject for the history file: short past-tense phrase matching what the user will commit (e.g. *Added location travel tasks*).

## Phase 6 — Handoff to the user

Summarize in chat:

- What was implemented and where (key paths).
- Tests added and that `npm test`, `lint`, and `build` pass.
- Any doc/skill updates (or explicitly “none”).
- New **`docs/history/NNN-….md`** and reminder to fill hash on the prior entry is already done per rolling rule.
- **Changes are uncommitted**—waiting for their review and commit instruction.

## Do not

- **`git commit`**, **`git push`**, or amend history unless explicitly requested.
- Guess commit hashes in history files (rolling fill only).
- Expand scope beyond the requested feature without asking.
- Rewrite unrelated code or “improve” drive-by files.

## Quick checklist

Copy and track:

```text
- [ ] Read architecture, tech-stack, v1-plans; explored related code/config
- [ ] Implemented feature (config → lib → features → UI)
- [ ] Tests written; npm test + lint + build all pass
- [ ] Docs/skills updated only if material (or noted none)
- [ ] docs/history NNN added; previous file hash filled from HEAD
- [ ] No git commit
```
