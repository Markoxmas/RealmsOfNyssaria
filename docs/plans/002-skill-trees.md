# 002 — Skill trees (talent-style)

**Status:** Partially implemented — learn-skill nodes, one upgrade-skill node (Arcane Bolt → Ignite proc), one stat-bonus node (Critical Power: 5 ranks of crit rate and crit damage), skill points per level, and the Skills page Skill tree / Skills tabs. Further upgrades, subclasses, and respec are still open.

## Problem (today)

- Players have a **five-slot combat loadout** and a full **skill catalog** on `/skills`, but no **progression** that gates or improves skills over levels.
- **Class** exists on the character (`classId`, e.g. warrior) but there is no **subclass**, no **talent points**, and no graph of unlocks.
- All configured skills are visible in the catalog regardless of level or choices; upgrades are not modeled (each “rank” would be a separate skill id in YAML — not wired to trees).

## Direction (target)

Add **WoW-style talent trees**: earn **skill points** on level-up, spend them on **nodes** in a directed graph (start at the top, prerequisites toward the bottom). Multiple **trees per class** (e.g. one tree per subclass or spec). UI lives on the **Skills** page under a **Skill tree** tab alongside the existing **Loadout** tab (catalog + slot bar).

### Skill points

- Character gains **+1 skill point** per level (or a configurable curve — **to be decided**) starting from level 2 or first delivery rule in config.
- **Unspent** points are stored on the character (persisted save).
- **Spent** points are tracked per node (rank count).
- **Respec** (reset tree for a gold cost or free in dev) — **to be decided**.

### Node types (three kinds)

| Type | YAML intent | Runtime effect |
| --- | --- | --- |
| **learn-skill** | `skillId` — must exist in `skills.yaml` | Skill becomes **available** for the loadout / combat (hidden from catalog until learned, or shown locked — **to be decided**). Typically **1 rank max**. |
| **upgrade-skill** | `replacesSkillId` + `grantsSkillId` | Spending the node **swaps** access: remove the old skill id from the player’s known set and add the upgraded skill id (both are separate rows in `skills.yaml`). Loadout auto-replaces slot if the old id was equipped — **to be decided**. |
| **stat-bonus** | `statBonuses[]` (same shape as equipment bonuses or a dedicated list) | **Permanent** character stat increases. **Multiple ranks** allowed: `maxRanks` > 1, each rank adds the same or scaled bonus. |

Nodes that do **not** grant a new skill id are the ones players can **invest multiple points** into (usually stat-bonus nodes with `maxRanks` > 1).

### Graph layout and prerequisites

- Trees are **DAGs** (no cycles). Player starts at **tier 1 / root** nodes (no prerequisites).
- To unlock a node, requirements must all be met:
  - **Parent links** — one or more **required node ids** with minimum **points spent** in each (usually 1).
  - **Tree points** — optional “≥ N points spent in this tree” before deeper tiers (**to be decided**).
- **Position** for UI: each node has **`row`** (tier, 1 = top) and **`column`** (sibling order) so the Skills page can draw columns and connector lines top → bottom.

Illustrative node (conceptual):

```yaml
nodes:
  - id: warrior-arms-2-crushing-mastery
    row: 2
    column: 1
    maxRanks: 3
    type: stat-bonus
    requires:
      - nodeId: warrior-arms-1-base
        points: 1
    statBonuses:
      - stat: atk
        value: 2
```

```yaml
  - id: warrior-arms-3-mortal-strike
    row: 3
    column: 2
    maxRanks: 1
    type: learn-skill
    requires:
      - nodeId: warrior-arms-2-crushing-mastery
        points: 1
    skillId: mortal-strike
```

```yaml
  - id: warrior-arms-4-improved-mortal-strike
    row: 4
    column: 2
    maxRanks: 1
    type: upgrade-skill
    requires:
      - nodeId: warrior-arms-3-mortal-strike
        points: 1
    replacesSkillId: mortal-strike
    grantsSkillId: mortal-strike-r2
```

### YAML packaging

- New file(s) under **`src/config/default/yaml/`**, e.g. **`skillTrees.yaml`**, loaded like other packs (not hardcoded in React).
- Top-level structure (**to be refined in parser**):

```yaml
skillTrees:
  - id: warrior-arms
    classId: warrior
    subclassId: arms          # optional; multiple trees per class
    name: Arms
    description: …
    nodes: [ … ]
```

- Validate at load time:
  - All `skillId` / `replacesSkillId` / `grantsSkillId` reference `skills.yaml`.
  - `requires` references exist in the same tree.
  - `row` / `column` unique per tree or stable ids for layout.
  - `maxRanks` ≥ 1; learn/upgrade nodes typically `maxRanks: 1`.

### Classes and subclasses

- Each **class** can define **multiple trees** (subclass / spec). Character stores **`classId`** today; extend with **`subclassId`** or “active tree loadout” — **to be decided**:
  - **Option A:** Pick one subclass; only that class’s trees are visible.
  - **Option B:** All class trees visible; points shared across trees (WoW MoP+ style hybrid).
- First delivery can ship **one tree per class** and add subclasses later.

### Skills page UI

- **Tabs** (or segmented control):
  1. **Loadout** — current loadout bar + draggable catalog (only **known** skills, or full catalog with locked state — **to be decided**).
  2. **Skill tree** — visual grid per active tree: icons for learn/upgrade nodes, stat labels for passives, rank pips, disabled state when prerequisites unmet, **Spend point** / **+** on valid nodes.
- Show **unspent skill points** in the header.
- Connector lines between nodes from `requires` + row/column layout.

### Simulation and combat

- Battle sim and loadout use **known skills** = base class kit + tree unlocks − replaced ids + granted upgrade ids.
- Stat-bonus nodes apply in **`lib/`** when computing character combat stats (same pipeline as equipment).
- Changing spent points while a fight is queued: re-sim unfinished combat if stats or known skills changed (**same policy as loadout change**).

### Persistence

- Store on character (or dedicated slice): **`skillPointsUnspent`**, **`skillTreeRanks`**: `Record<nodeId, ranksSpent>`.
- Migrate safely when YAML nodes are removed or renamed.

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Points per level | 1 per level vs every N levels |
| Known vs visible skills | Hide unknown skills in catalog vs show locked |
| Subclass selection | When and how player picks Arms vs Fury |
| Cross-tree requirements | Allow requires across trees? |
| PvE respec cost | Gold sink vs free |
| Monster/boss trees | Out of scope for player trees v1 |

## Suggested implementation order

1. YAML schema + parser + types in `src/lib/`.
2. Character state: points, ranks, apply stat bonuses + known skill set.
3. Skills page **Loadout** tab filter (known skills only).
4. **Skill tree** tab UI (read-only graph, then spend interaction).
5. Subclass / multi-tree content in YAML.

## Related docs

- [006-class-combat-resources.md](006-class-combat-resources.md) — per-class MP/rage and skill costs
- [02-skills.md](../features/02-skills.md) — loadout, procs, combat behavior (see history ~102–104)
- [01-character.md](../features/01-character.md) — class and stats
- [architecture.md](../architecture.md) — config → `lib/` → Redux → UI

## Out of scope (first delivery of this plan)

- Full subclass quest lines or dual-spec respec at inn.
- Procedural infinite trees.
- Monster talent trees (use `monsters.yaml` skills list for now).

## Why change

- Delivers **long-term class fantasy** and meaningful level-ups beyond raw stats.
- **Config-authored trees** match YAML skills and upgrade-by-new-id pattern already used in design.
- Separates **what you can use** (tree) from **what you bring to fight** (five-slot loadout).