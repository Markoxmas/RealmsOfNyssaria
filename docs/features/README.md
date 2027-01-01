# Feature docs

User-facing behavior for each **main nav** area (see `src/lib/mainNavItems.ts`). Files are prefixed **`01`–`13`** in **menu order** so they sort alphabetically. These are **product overviews**, not implementation guides — for code layout use [architecture.md](../architecture.md).

| Doc | Nav label | Route |
| --- | --- | --- |
| [01-character.md](01-character.md) | Character | `/character` (+ achievements tab; see [10-achievements.md](10-achievements.md)) |
| [02-skills.md](02-skills.md) | Skills | `/skills` |
| [03-tasks.md](03-tasks.md) | Tasks | `/tasks` (+ battle sub-routes) |
| [04-map.md](04-map.md) | Map | `/map` (+ place activities) |
| [05-companions.md](05-companions.md) | Companions | `/companions` |
| [06-inventory.md](06-inventory.md) | Inventory | `/inventory` |
| [07-upgrade.md](07-upgrade.md) | Upgrade | `/upgrade` |
| [08-professions.md](08-professions.md) | Professions | `/professions` |
| [09-quests.md](09-quests.md) | Quests | `/quests`, `/quests/:questId` |
| [10-achievements.md](10-achievements.md) | *(Character tab)* | `/character?tab=achievements` |
| [11-book-of-knowledge.md](11-book-of-knowledge.md) | Book of Knowledge | `/book-of-knowledge` |
| [12-map-builder.md](12-map-builder.md) | Map Builder (dev) | `/dev/map-builder` |
| [13-settings.md](13-settings.md) | Settings | `/settings` |
| [14-reputation.md](14-reputation.md) | *(Character tab)* | `/character?tab=reputation` |

## Agent rule (required)

**Part of every feature delivery:** when code changes **what the player can do or see**, update the matching **`NN-<slug>.md`** in the **same work session** — add bullets for new behavior; adjust bullets when behavior changes. List only **implemented** behavior (no “planned” or “not available” sections).

Workflow: [.cursor/skills/implement-feature/SKILL.md](../../.cursor/skills/implement-feature/SKILL.md) Phase 4 and [AGENTS.md](../../AGENTS.md#documentation-upkeep-required).

## Maintaining these files

1. Edit **`docs/features/NN-<slug>.md`** — short scannable bullets.
2. New **main nav item** → insert at menu order (renumber if needed), update the table above, [architecture.md](../architecture.md), and [AGENTS.md](../../AGENTS.md) if needed.
3. Larger structural or v1 scope changes → also [v1-plans.md](../v1-plans.md) / [architecture.md](../architecture.md) per implement-feature Phase 4.