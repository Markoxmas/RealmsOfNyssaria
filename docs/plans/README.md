# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [002](002-map-travel-between-locations.md) | Map travel between locations | Character position, terrain pathfinding, timed travel tasks in the queue |
| [003](003-stochastic-task-time-estimation.md) | Stochastic task time estimation | Estimates vs exact ETAs for combat/collect; progress-aware remaining time; anti-reroll rules |
| [004](004-cancelable-tasks.md) | Cancelable tasks | Per-kind cancel rules: partial profession progress, combat loot-so-far, mid-travel position |
| [005](005-combat-skills-system.md) | Combat skills system | Config skills: cooldowns, cast/channel, buffs/debuffs; sim + UI + class loadouts |
| [006](006-combat-floating-feedback.md) | Combat floating feedback | MMORPG-style damage/heal numbers, crit styling, blocked hits on battle view |
| [007](007-combat-queue-reconcile-on-character-change.md) | Combat queue reconcile on character change | Re-simulate active/queued fights when gear, level, or combat stats change mid-queue |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.