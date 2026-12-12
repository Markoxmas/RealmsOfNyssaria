# Feature docs

User-facing behavior for each **main nav** area (see `src/lib/mainNavItems.ts`). Files are prefixed **`01`–`09`** in **menu order** so they sort alphabetically. These are **product overviews**, not implementation guides — for code layout use [architecture.md](../architecture.md).

| Doc | Nav label | Route |
| --- | --- | --- |
| [01-character.md](01-character.md) | Character | `/character` |
| [02-tasks.md](02-tasks.md) | Tasks | `/tasks` (+ battle sub-routes) |
| [03-map.md](03-map.md) | Map | `/map` (+ place activities) |
| [04-inventory.md](04-inventory.md) | Inventory | `/inventory` |
| [05-upgrade.md](05-upgrade.md) | Upgrade | `/upgrade` |
| [06-professions.md](06-professions.md) | Professions | `/professions` |
| [07-quests.md](07-quests.md) | Quests | `/quests`, `/quests/:questId` |
| [08-book-of-knowledge.md](08-book-of-knowledge.md) | Book of Knowledge | `/book-of-knowledge` |
| [09-map-builder.md](09-map-builder.md) | Map Builder (dev) | `/dev/map-builder` |

## Agent rule (required)

**Part of every feature delivery:** when code changes **what the player can do or see**, update the matching **`NN-<slug>.md`** in the **same work session** — add bullets for new behavior; adjust bullets when behavior changes. List only **implemented** behavior (no “planned” or “not available” sections).

Workflow: [.cursor/skills/implement-feature/SKILL.md](../../.cursor/skills/implement-feature/SKILL.md) Phase 4 and [AGENTS.md](../../AGENTS.md#documentation-upkeep-required).

## Maintaining these files

1. Edit **`docs/features/NN-<slug>.md`** — short scannable bullets.
2. New **main nav item** → insert at menu order (renumber if needed), update the table above, [architecture.md](../architecture.md), and [AGENTS.md](../../AGENTS.md) if needed.
3. Larger structural or v1 scope changes → also [v1-plans.md](../v1-plans.md) / [architecture.md](../architecture.md) per implement-feature Phase 4.