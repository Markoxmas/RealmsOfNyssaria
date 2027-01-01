# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [008](008-goal-based-queue-tasks.md) | Goal-based queue tasks | Stop when (items, level, gold, shop buy) instead of only fixed kill/gather counts; UX surfaces TBD |
| [009](009-raids.md) | Raids | Multi-encounter instances like dungeons; kills stay dead until raid resets on an interval; death retries without wiping progress |
| [010](010-world-map-overview.md) | World map overview | Zoom out to see the full part grid; click a region to jump part view faster than arrow-by-arrow navigation |
| [011](011-quest-unlocks-and-item-transform.md) | Quest unlocks & item transform | Gated Available quests (level, quest, achievement, worn gear); ascend turn-in swaps equipment for a new template id |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.