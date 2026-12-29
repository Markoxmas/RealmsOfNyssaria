# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [001](001-achievement-system.md) | Achievement system | Config-driven milestones (kills, dungeons, bosses, quests, gold, gear tier); counters + Achievements nav page |
| [002](002-global-game-config.md) | Global game config | Single `game.yaml` for max level, EXP curve, starter stats, inventory slots, starter gold, shared balance knobs |
| [003](003-map-travel-terrain-and-pathfinding.md) | Map travel terrain & pathfinding | Roads/blocked terrain in YAML, per-tile movement cost, shortest-time paths; room for future mounts (fly/swim/walk) |
| [004](004-character-monster-portraits-and-skins.md) | Portraits & character skins | Battle/character/shop/place art; monster & merchant images; unlockable skins (tier, boss, gold, …) |
| [005](005-secondary-stats-and-rating-curves.md) | Secondary stats & rating curves | Haste-style ratings on gear; YAML mapping to atk speed, crit, etc.; optional primary-stat audit |
| [006](006-transferable-dots-and-debuffs.md) | Transferable DoTs & debuffs | Per-skill `transferToNextTarget` flag; carry dots/enemy debuffs across multi-kill battles (WoW-style) |
| [007](007-gear-progression-expansion.md) | Gear progression expansion | Compare +N, reforge, sockets, sets, legendaries vs gems/enchants only; pick a coherent long-term gear meta |
| [008](008-goal-based-queue-tasks.md) | Goal-based queue tasks | Stop when (items, level, gold, shop buy) instead of only fixed kill/gather counts; UX surfaces TBD |
| [009](009-combat-death-and-resurrection.md) | Combat death & resurrection | On-death policy, resurrect timer, dungeon/boss rules |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.