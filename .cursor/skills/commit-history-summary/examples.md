# Commit summary examples (Realms of Nyssaria)

Full rules: [SKILL.md](SKILL.md). Agent index: [AGENTS.md](../../../AGENTS.md).

## Adding a new history entry (before `git commit`)

You are on `main` at commit `6360a42`. You will commit docs that include history `054-….md` for the **new** commit.

1. Set hash on **053** (still empty):

```markdown
**Commit:** `6360a42` · … · *Add commit history summaries and summary-writing skill.*
```

(`6360a42` = `git rev-parse --short HEAD`.)

2. Create **054** with **empty** hash:

```markdown
# 054 — Drop commit hashes from history entries

**Commit:** · Thu Oct 29, 2026 · *Drop commit hashes from history entries*
```

3. `git add` + single commit. Do **not** amend to add `b723efb` to 054 — that happens when someone writes **055** later.

## Filled entry (not the latest file)

```markdown
# 019 — Improved amount input for tasks

**Commit:** `5503e53` · Mon Jul 21, 2026 · *Improved amount input for tasks*

## What was done

Shared quantity control for gather and battle forms.

- **`AmountStepper`** — Reusable +/- (and input) for task amounts.

## Outcome

Consistent UX when setting how many gathers or kills to queue.
```

## Latest entry (hash still empty)

```markdown
# 054 — Drop commit hashes from history entries

**Commit:** · Thu Oct 29, 2026 · *Drop commit hashes from history entries*
```

## Anti-patterns

- Inventing `` `abc1234` `` before commit, then amending repeatedly to “fix” the hash.
- Putting a hash on the newest history file before the **next** history file is written.
