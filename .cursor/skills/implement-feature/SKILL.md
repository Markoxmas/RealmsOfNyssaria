---
name: implement-feature
description: >-
  End-to-end feature workflow for Realms of Nyssaria: read project docs and
  v1 plans, implement, add tests and run until green, update docs/features
  and other agent helper files as required, write docs/history entry,
  never git commit. Use when implementing a feature, task, or user story in
  this repo.
---

# Implement a feature

Follow this workflow when the user asks you to build or extend game functionality. **Never `git commit`** unless the user **explicitly** asks in chat (e.g. “commit”, “history + commit”). The user **always reviews the diff first**—leave changes uncommitted at handoff. See [AGENTS.md](../../../AGENTS.md) for how this skill fits the rest of project docs.

## Phase 1 — Gather context (before coding)

Read enough to avoid wrong layers and duplicate work.

**Always read (skim, then deep-read relevant sections):**

| Doc | Why |
| --- | --- |
| [docs/architecture.md](../../../docs/architecture.md) | Folders, config vs `lib/` vs Redux vs UI |
| [docs/tech-stack.md](../../../docs/tech-stack.md) | Stack, Redux conventions, npm age policy |
| [docs/v1-plans.md](../../../docs/v1-plans.md) | Big-picture product intent for v1 |
| [docs/features/](../../../docs/features/) | Current player-facing behavior per nav item (read + update when UI/actions change) |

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

**Write tests** following [.cursor/skills/write-tests/SKILL.md](../write-tests/SKILL.md): files under **`test/`** mirroring **`src/`**, names `/<sameBaseName>.test.ts`, order matching source top-to-bottom.

**Test runner:**

- If `package.json` has a `"test"` script, use it.
- If there is **no** test setup yet, add **Vitest** (fits Vite): `vitest` devDependency, `"test": "vitest run"` and `"test:watch": "vitest"`, config as needed — see **write-tests** skill for layout and conventions.

**Run the full check suite every iteration until green:**

```bash
npm test
npm run lint
npm run build
```

If **`npm test`** fails: fix code or tests, then run **all three commands again**. Repeat until they pass. Do not skip `build`—TypeScript must compile.

Do not leave failing tests or a broken build for the user to discover.

## Phase 4 — Update agent and project docs (required check)

Before handoff, use the upkeep table in [AGENTS.md](../../../AGENTS.md#documentation-upkeep-required). **Do not** finish feature work without updating every row that applies.

### Always for player-visible work

If the user **can do or see something new or different**, update the matching **`docs/features/NN-<slug>.md`** with bullet points (implemented behavior only). Update [docs/features/README.md](../../../docs/features/README.md) if you add a nav item (`09-…`, etc.).

### Update when the change type matches

| Change | Update |
| --- | --- |
| Player-facing behavior in a nav area | **`docs/features/NN-<slug>.md`** (required) |
| New main nav item or route | `docs/features/` + [docs/architecture.md](../../../docs/architecture.md) (+ [AGENTS.md](../../../AGENTS.md) doc map if needed) |
| New top-level folder or config file type | [docs/architecture.md](../../../docs/architecture.md) |
| npm scripts, dependencies, test runner, stack rules | [docs/tech-stack.md](../../../docs/tech-stack.md), [README.md](../../../README.md) if setup changed |
| v1 scope delivered or re-scoped | [docs/v1-plans.md](../../../docs/v1-plans.md) |
| New or changed agent convention | Relevant skill under [.cursor/skills/](../) and [AGENTS.md](../../../AGENTS.md) |
| New tests added | [write-tests](../write-tests/SKILL.md) patterns; tech-stack if Vitest was bootstrapped |

### Usually skip

- Internal refactors with **no** player-visible change (no `docs/features/` edit).
- Content-only YAML tweaks that do not change what the player can do (no feature doc change unless drops/unlocks new UI-visible behavior).

Keep edits minimal and factual—**current** behavior only, not roadmap text in feature files.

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
- **Doc/skill updates** — list each file touched (`docs/features/…`, architecture, skills, etc.) or state none applied and why.
- New **`docs/history/NNN-….md`** and reminder to fill hash on the prior entry is already done per rolling rule.
- **Changes are uncommitted** — tell the user to review in the editor / `git diff` and say when they want a commit. Do **not** commit as part of handoff.

## Do not

- **`git commit`**, **`git push`**, or amend unless the user **explicitly** requested it in that thread (not implied by “done” or “ship it”).
- Commit because tests passed, history was written, or the task “felt complete”.
- Guess commit hashes in history files (rolling fill only).
- Expand scope beyond the requested feature without asking.
- Rewrite unrelated code or “improve” drive-by files.

## Quick checklist

Copy and track:

```text
- [ ] Read architecture, tech-stack, v1-plans, relevant docs/features; explored related code/config
- [ ] Implemented feature (config → lib → features → UI)
- [ ] Tests written; npm test + lint + build all pass
- [ ] Phase 4: docs/features/ if player-visible; other helper docs/skills per AGENTS upkeep table
- [ ] docs/history NNN added; previous file hash filled from HEAD
- [ ] No git commit
```
