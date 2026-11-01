# 055 — Add docs, AGENTS guide, README, and agent skills

**Commit:** `553ff8a` · Sun Nov 1, 2026 · *Add docs, AGENTS guide, README, and agent skills*

## What was done

Project documentation and Cursor agent workflow (docs-only plus skills; no gameplay code).

- **`docs/`** — `architecture.md`, `tech-stack.md`, `v1-plans.md`; commit history moved from root `history/` to `docs/history/` with rolling hash backfill on entries.
- **`AGENTS.md`** — Entry index for when to read docs and skills; links npm **7-day** supply-chain policy.
- **`README.md`** — Short product overview, setup (`npm install --before=…`), scripts, links to docs.
- **`.cursor/skills/`** — `implement-feature`, `react-code`, `redux-code`; updated `commit-history-summary` (rolling hashes, cross-links).
- **Removed** — Root `history/` duplicates and legacy `markdown/system.md`, `markdown/version_plans/v1-0.md` (content superseded by `docs/`).

## Outcome

Humans and agents have a single map from README/AGENTS into architecture, stack, v1 plans, history, and feature workflow skills.
