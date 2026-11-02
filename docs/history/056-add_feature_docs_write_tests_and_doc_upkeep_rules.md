# 056 — Add feature docs, write-tests skill, and doc upkeep rules

**Commit:** `c19853f` · Sun Nov 1, 2026 · *Add feature docs, write-tests skill, and doc upkeep rules*

## What was done

Agent and product documentation (no gameplay code).

- **`docs/features/`** — Menu-ordered `01`–`08` bullet overviews per nav area; README with maintenance rules.
- **`.cursor/skills/write-tests/`** — Vitest layout under `test/` mirroring `src/`, describe/it style, test order matches source.
- **`AGENTS.md`**, **`implement-feature`** — Required documentation upkeep table; **`docs/features/`** mandatory when player-visible behavior changes.
- **`architecture.md`**, **`v1-plans.md`** — Links to feature docs.

## Outcome

Agents have a player-behavior catalog to read and must keep feature docs and helper files in sync during feature work.
