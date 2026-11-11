---
name: commit-history-summary
description: >-
  Writes concise per-commit implementation summaries for Realms of Nyssaria
  in docs/history/NNN-slug.md. Use when documenting git commits, extending
  the history folder, summarizing what a commit implemented, or batch-writing
  commit changelog entries.
---

# Commit history summary

Produce scannable markdown files so someone can read `docs/history/` top-to-bottom and see what the project gained commit by commit. Used at the end of [.cursor/skills/implement-feature/SKILL.md](../implement-feature/SKILL.md) Phase 5 and whenever the user asks to document commits. Index: [AGENTS.md](../../../AGENTS.md).

**Git:** Writing or updating history files does **not** mean the agent should `git commit`. During feature work, prepare `docs/history/NNN-….md` with an empty hash and stop; the user reviews and commits when they ask.

## Output location and naming

- **Folder:** `docs/history/`
- **Filename:** `NNN-slug.md`
  - `NNN` — three-digit index in **chronological** order (oldest git commit = `001`).
  - `slug` — commit subject lowercased, spaces → underscores, drop punctuation (e.g. *Initial plan* → `initial_plan`, *2 by 2 basic map* → `2_by_2_basic_map`).
- **Do not** renumber existing files when adding new commits; append the next number after the latest `docs/history/` entry.

## Commit hash (rolling fill)

Each file documents **one** git commit. The short hash goes on the **Commit:** line, but you often write the history file **before** that commit exists, so the hash for *this* file is not known yet.

**Rule:** The **latest** history file always has an **empty** hash. Every **older** file should have the real short hash for the commit it describes.

When you add a **new** history file `NNN-….md` (for the commit you are about to make):

1. Run `git rev-parse --short HEAD` — that is the hash for commit **NNN − 1**.
2. Open `docs/history/(NNN−1)-….md` and set its **Commit:** line to include that hash (if still empty).
3. Write `NNN-….md` with **Commit:** line **without** a hash (date + subject only).
4. Commit everything together. **Do not** amend or second-commit just to patch the hash on `NNN` — the **next** history entry will fill it.

When **backfilling** many past commits in one session (no new commit yet), set hashes from `git log --reverse --format=%h` (line *K* → file `00K-….md`). Still leave the **highest** numbered file’s hash empty if it describes the tip commit you have not re-documented yet.

**Never** guess or invent a hash. **Never** amend in a loop to “fix” the current file’s hash.

### Commit line format

With hash (filled later or when backfilling):

```markdown
**Commit:** `b723efb` · Thu Oct 29, 2026 · *Drop commit hashes from history entries*
```

Without hash (the file you are adding **now**, before commit):

```markdown
**Commit:** · Thu Oct 29, 2026 · *Your commit subject here*
```

Use the commit’s **AuthorDate** (or `git log -1 --format=%ad` for the commit you are documenting) for the date.

## Workflow

1. **Resolve the commit** — Oldest-first: `git log --reverse --oneline`. For one commit: `git show --stat --format=fuller <hash>` and skim the diff if stats are unclear.
2. **Classify the commit** — Feature, content-only YAML, refactor-only, docs-only, or mixed. Lead with what **changed for the player or product**, not file moves alone.
3. **Apply rolling hash rule** — Update previous file’s hash from `HEAD` when adding a new entry; new file hash empty.
4. **Write the file** using the template below.
5. **Verify** — Outcome matches the diff; no invented features; refactors say “no behavior change” when true.

## Document template

```markdown
# NNN — Short title (matches commit subject)

**Commit:** · <Weekday Mon D, YYYY> · *Exact git subject line*

## What was done

One short intro sentence (optional), then bullets.

- **Area or file** — What was implemented or changed, in plain language.

## Outcome

One or two sentences: what you can do or what state the project is in after this commit.
```

(Omit the hash on the **Commit:** line for the new file; see rolling fill above.)

## Writing rules

| Do | Avoid |
|----|--------|
| Past tense, concise bullets | Full file trees or every renamed path |
| Name slices, pages, config packs when they matter | Line-by-line diff narration |
| Call out **content-only** vs **refactor-only** commits | Treat refactors as big features |
| Mention persistence when `localStorage` / migrate logic changes | Generic “improved code quality” |
| Backtick `paths/`, `sliceNames`, and important config files | Copying the entire commit message |
| Fill prior file hash from `git rev-parse HEAD` | Amending to patch the new file’s hash |

**Bullets:** Prefer 3–8 per commit. **Outcome:** Answer “So what?” — behavior, new screen, or docs-only.

## Numbering

```bash
git log --reverse --oneline | wc -l   # commits on branch
ls docs/history/*.md | wc -l          # should match when fully documented
```

## Examples in this repo

- `docs/history/001-initial_plan.md` — docs-only, no app code.
- `docs/history/012-organising_files_into_subfolders.md` — refactor-only.
- `docs/history/043-four_types_of_quests_logic.md` — large feature.

See [examples.md](examples.md).

## Batch requests

When the user asks for “next N commits”:

1. List commits after the last numbered file (`git log --reverse --oneline`, slice the range).
2. One file per commit; backfill hashes for all but the last file in the batch if committing in one go.
3. Do not create git commits unless explicitly asked.
