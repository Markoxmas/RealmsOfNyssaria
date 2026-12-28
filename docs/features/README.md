# Feature docs

User-facing behavior for each **main nav** area (see `src/lib/mainNavItems.ts`). Files are prefixed **`01`–`10`** in **menu order** so they sort alphabetically. These are **product overviews**, not implementation guides — for code layout use [architecture.md](../architecture.md).

| Doc | Nav label | Route |
| --- | --- | --- |
| [01-character.md](01-character.md) | Character | `/character` |
| [02-skills.md](02-skills.md) | Skills | `/skills` |
| [03-tasks.md](03-tasks.md) | Tasks | `/tasks` (+ battle sub-routes) |
| [04-map.md](04-map.md) | Map | `/map` (+ place activities) |
| [05-inventory.md](05-inventory.md) | Inventory | `/inventory` |
| [06-upgrade.md](06-upgrade.md) | Upgrade | `/upgrade` |
| [07-professions.md](07-professions.md) | Professions | `/professions` |
| [08-quests.md](08-quests.md) | Quests | `/quests`, `/quests/:questId` |
| [09-book-of-knowledge.md](09-book-of-knowledge.md) | Book of Knowledge | `/book-of-knowledge` |
| [10-map-builder.md](10-map-builder.md) | Map Builder (dev) | `/dev/map-builder` |
| [11-settings.md](11-settings.md) | Settings | `/settings` |

## Agent rule (required)

**Part of every feature delivery:** when code changes **what the player can do or see**, update the matching **`NN-<slug>.md`** in the **same work session** — add bullets for new behavior; adjust bullets when behavior changes. List only **implemented** behavior (no “planned” or “not available” sections).

Workflow: [.cursor/skills/implement-feature/SKILL.md](../../.cursor/skills/implement-feature/SKILL.md) Phase 4 and [AGENTS.md](../../AGENTS.md#documentation-upkeep-required).

## Maintaining these files

1. Edit **`docs/features/NN-<slug>.md`** — short scannable bullets.
2. New **main nav item** → insert at menu order (renumber if needed), update the table above, [architecture.md](../architecture.md), and [AGENTS.md](../../AGENTS.md) if needed.
3. Larger structural or v1 scope changes → also [v1-plans.md](../v1-plans.md) / [architecture.md](../architecture.md) per implement-feature Phase 4.