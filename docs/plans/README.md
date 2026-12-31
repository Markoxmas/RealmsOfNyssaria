# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [001](001-achievement-system.md) | Achievement system | Config-driven milestones (kills, dungeons, bosses, quests, gold, gear tier); counters + Achievements nav page |
| [007](007-gear-progression-expansion.md) | Gear progression expansion | Compare +N, reforge, sockets, sets, legendaries vs gems/enchants only; pick a coherent long-term gear meta |
| [008](008-goal-based-queue-tasks.md) | Goal-based queue tasks | Stop when (items, level, gold, shop buy) instead of only fixed kill/gather counts; UX surfaces TBD |
| [009](009-combat-death-and-resurrection.md) | Combat death & resurrection | On-death policy, resurrect timer, dungeon/boss rules |
| [010](010-combat-test-suite-performance.md) | Combat test suite performance | Skills-only sim slowness; unskip reconcile tests; gate battle logs in Vitest |
| [011](011-reward-rate-buffs.md) | Reward-rate buffs | Configurable EXP / gold / item drop rate modifiers on buff abilities (pets first) |
| [012](012-reputation-system.md) | Reputation system | Config-defined faction standing (currency-like scores); grants from quests, kills, and similar |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.