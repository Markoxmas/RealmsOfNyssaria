# 019 — Improved amount input for tasks

**Commit:** `5503e53` · Mon Jul 21, 2026 · *Improved amount input for tasks*

## What was done

Shared quantity control for gather and battle forms.

- **`AmountStepper`** — Reusable +/- (and input) for task amounts.
- **Refactor** — `CollectableAmountRow` and `MonsterAmountRow` use the stepper.

## Outcome

Consistent UX when setting how many gathers or kills to queue.
