---
name: commit-history-summary
description: >-
  Writes concise per-commit implementation summaries for Realms of Nyssaria
  in history/NNN-slug.md. Use when documenting git commits, extending the
  history folder, summarizing what a commit implemented, or batch-writing
  commit changelog entries.
---

# Commit history summary

Produce scannable markdown files so someone can read `history/` top-to-bottom and see what the project gained commit by commit.

## Output location and naming

- **Folder:** `history/` at repo root (same level as `src/`).
- **Filename:** `NNN-slug.md`
  - `NNN` — three-digit index in **chronological** order (oldest commit = `001`).
  - `slug` — commit subject lowercased, spaces → underscores, drop punctuation (e.g. *Initial plan* → `initial_plan`, *2 by 2 basic map* → `2_by_2_basic_map`).
- **Do not** renumber existing files when adding new commits; append the next number after the latest `history/` entry.

## Workflow

1. **Resolve the commit** — Oldest-first order: `git log --reverse --oneline`. For one commit: `git show --stat --format=fuller <hash>` and skim the diff if stats are unclear.
2. **Classify the commit** — Feature, content-only YAML, refactor-only, docs-only, or mixed. Lead with what **changed for the player or product**, not file moves alone.
3. **Write the file** using the template below.
4. **Verify** — Outcome matches the diff; no invented features; refactors say “no behavior change” when true.

## Document template

```markdown
# NNN — Short title (matches commit subject)

**Commit:** <Weekday Mon D, YYYY> · *Exact git subject line*

(Do **not** include the git hash — the history file is part of the same commit, so the hash is not known until after commit.)

## What was done

One short intro sentence (optional), then bullets.

- **Area or file** — What was implemented or changed, in plain language.
- Group related bullets (config, Redux, UI, persistence) when a commit is large.

## Outcome

One or two sentences: what you can do or what state the project is in after this commit.
```

## Writing rules

| Do | Avoid |
|----|--------|
| Past tense, concise bullets | Full file trees or every renamed path |
| Name slices, pages, config packs when they matter | Line-by-line diff narration |
| Call out **content-only** vs **refactor-only** commits | Treat refactors as big features |
| Mention persistence when `localStorage` / migrate logic changes | Generic “improved code quality” |
| Backtick `paths/`, `sliceNames`, and important config files | Copying the entire commit message |

**Intro line (optional):** e.g. “Planning docs only — no app code yet.” or “Refactor-only: grouped code by domain.”

**Bullets:** Prefer 3–8 bullets per commit; merge tiny changes. For huge asset-only commits, one bullet for assets + one for code is enough.

**Outcome:** Answer “So what?” — playable behavior, new screen, data model ready for next step, or docs/layout only.

## Numbering new commits

```bash
# Next index = count of existing history files + 1, or:
git log --reverse --oneline | wc -l   # total commits on branch
# Match history file count to commit order when backfilling a range.
```

When summarizing commit *K* in chronological order, the file is `history/` + zero-padded *K* + slug.

## Examples in this repo

- `history/001-initial_plan.md` — docs-only, no app code.
- `history/012-organising_files_into_subfolders.md` — refactor-only outcome.
- `history/043-four_types_of_quests_logic.md` — large feature: systems + integration.

Read one similar commit before writing an unfamiliar type (refactor vs feature vs content).

## Batch requests

When the user asks for “next N commits”:

1. List commits after the last numbered `history/` file (`git log --reverse --oneline`, slice the range).
2. One file per commit; keep tone and length consistent with neighbors.
3. Do not create commits or edit git history unless explicitly asked.
