# 150 — Quest unlock plan and retire gear progression 007

**Commit:** · Sat Jan 2, 2027 · *Add quest unlock plan 011 and remove obsolete gear progression plan 007*

## What was done

- **Plan 011** — [`docs/plans/011-quest-unlocks-and-item-transform.md`](../plans/011-quest-unlocks-and-item-transform.md): quest **unlock** rules (level, prerequisite quest, achievement, worn gear with fusion/enchant/gem thresholds) and **equipment transform** turn-in (sacrifice upgraded piece → new template id).
- **Plans index** — Registered 011 in [`docs/plans/README.md`](../plans/README.md).
- **Removed plan 007** — Deleted [`007-gear-progression-expansion.md`](../plans/007-gear-progression-expansion.md) (fusion and upgrade behavior now live in features/history; transform/gating captured in 011).
- **v1-plans** — Gear section points at [07-upgrade](../features/07-upgrade.md) and plan 011 instead of 007.

## Outcome

Future work on gated quests and ascend/exchange quests has a single plan doc; stale layered-meta 007 is gone from the plans folder.