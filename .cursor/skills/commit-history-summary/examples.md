# Commit summary examples (Realms of Nyssaria)

## Minimal feature commit

```markdown
# 019 — Improved amount input for tasks

**Commit:** `5503e53` · Mon Jul 21, 2026 · *Improved amount input for tasks*

## What was done

Shared quantity control for gather and battle forms.

- **`AmountStepper`** — Reusable +/- (and input) for task amounts.
- **Refactor** — `CollectableAmountRow` and `MonsterAmountRow` use the stepper.

## Outcome

Consistent UX when setting how many gathers or kills to queue.
```

## Refactor-only commit

```markdown
# 012 — Organising files into subfolders

**Commit:** `b631d42` · Mon Jul 21, 2026 · *Organising files into subfolders*

## What was done

Refactor-only: grouped code by domain (no behavior change).

- **`components/`** → `map/`, `professions/`, `tasks/`.
- **`pages/`**, **`lib/`**, **`types/`** — Same domain split; router imports updated.

## Outcome

Easier to find map vs profession vs task code as features grow.
```

## Docs-only commit

```markdown
# 049 — Improved system markdown

**Commit:** `34254aa` · Tue Jul 29, 2026 · *Improved system markdown*

## What was done

Tiny doc tweak only.

- **`markdown/system.md`** — One-line clarification/update (no code changes).

## Outcome

System doc stays aligned with recent config/dev work.
```

## Anti-pattern (too verbose)

```markdown
- Modified src/features/tasks/tasksSlice.ts line 45...
- Renamed foo to bar in 12 files...
```

Prefer: **`tasksSlice`** — Battle tasks queued with chained end times; persistence extended.
