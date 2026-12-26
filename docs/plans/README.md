# Improvement plans

Notes on **intended refactors and follow-ups** that are not yet implemented. These complement [v1-plans.md](../v1-plans.md) (product scope) and [history/](../history/) (what shipped).

| # | Plan | Summary |
| --- | --- | --- |
| [001](001-combat-skills-improvements.md) | Combat skills improvements | Persisted loadout (done), chance-based proc effects (bleed/debuff from casts and physical hits) |
| [002](002-skill-trees.md) | Skill trees (talent-style) | Skill points per level, YAML-defined talent graphs (learn / upgrade / stat nodes), subclasses, Skills page Loadout + Skill tree tabs |
| [003](003-map-travel-terrain-and-pathfinding.md) | Map travel terrain & pathfinding | Roads/blocked terrain in YAML, per-tile movement cost, shortest-time paths; room for future mounts (fly/swim/walk) |
| [004](004-quest-lore-and-story-pages.md) | Quest lore & story pages | YAML paged lore (text/image blocks), accept flow through story then objectives, Read story on ongoing/completed |
| [005](005-full-save-persistence.md) | Full save persistence | Persist character (incl. mapLocation + gear), inventory (gold + runtime items), professions; validation/migration; keep upgrade/mapBuilder ephemeral |
| [006](006-class-combat-resources.md) | Class combat resources | Per-class YAML resources (MP, rage, etc.), skill costs, sim + HUD, generation/regen rules |

When you start work on a plan, compare with current code in [architecture.md](../architecture.md) and recent [history/](../history/) entries.