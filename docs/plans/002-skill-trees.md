# 002 — Skill tree subclasses (multiple trees per class)

**Status:** Not implemented — core talent trees (YAML nodes, skill points, learn / upgrade / stat-bonus, Skills page, combat recalc) are shipped; **subclasses and multiple trees per class** are not.

## Problem (today)

- `skillTrees.yaml` can list many trees, but each tree only has **`classId`**. There is no **`subclassId`** on trees or on the character.
- `getSkillTreesForClass` returns **every tree** for the player’s class. There is no way to model Arms vs Fury (or similar) as separate graphs with separate fantasy.
- The Skills page shows **one combined view** for the class; it cannot switch between subclass trees or reflect a player’s chosen spec.

## Direction (target)

Add **subclasses** so a **class** can own **multiple skill trees** (typically one tree per subclass). Players have a **subclass** (or active spec) that determines **which tree(s)** they use on the Skill tree tab, while reusing the existing node types, spend rules, and combat integration.

### Data model

- Extend **`SkillTree`** config and parser with optional or required **`subclassId`** (string id, unique within `classId`).
- Extend **character** state with **`subclassId`** (or equivalent “active spec” id). Persist with other character fields when saves are on.
- **Tree lookup:** resolve visible trees from `classId` + `subclassId` (and/or “all trees for this subclass” if one subclass ever maps to more than one tree — **to be decided**).
- **Spent ranks** stay in global **`skillTreeRanks`** by node id; validate that spent nodes belong to trees the character is allowed to use (or grandfather points when switching spec — **to be decided**).

Example packaging (conceptual):

```yaml
skillTrees:
  - id: warrior-arms
    classId: warrior
    subclassId: arms
    name: Arms
    description: …
    nodes: [ … ]

  - id: warrior-fury
    classId: warrior
    subclassId: fury
    name: Fury
    description: …
    nodes: [ … ]
```

### Subclass selection

| Topic | Options |
| --- | --- |
| **When** | At character creation, first visit to trainer, or any time before spending points — **to be decided** |
| **Visibility** | **A:** One active subclass; only that tree is shown. **B:** All class trees visible; points shared (hybrid) — **to be decided** |
| **Switching** | Free in dev; gold or quest gate in production — **to be decided**. Clear or freeze ranks on other trees when switching — **to be decided** |

First delivery can ship **two warrior subclasses in YAML** plus a simple **picker** on the Skills page (or Character), without full quest lines.

### Skills page UI

- **Skill tree** tab: show the **active subclass** tree (or a **subclass switcher** + one tree per selection).
- Header still shows **unspent skill points**; spending behavior unchanged.
- If multiple trees are visible under one class, make it obvious which tree a node belongs to (tabs, labels, or separate graphs).

### Content & validation

- Load-time checks: every tree’s `classId` is valid for the current class system; `subclassId` is consistent within a class; node ids remain unique **per tree** (or globally — match existing parser rules).
- Add a **second warrior tree** in config as a proof point (nodes can be minimal stubs).

### Out of scope for this plan

- Moving **class / subclass definitions** out of TypeScript into YAML — see [007-config-driven-classes-and-subclasses.md](007-config-driven-classes-and-subclasses.md).
- **Respec** (reset ranks for a cost).
- Subclass **quests**, trainers on the map, or dual-spec at an inn.
- Monster talent trees.

## Suggested implementation order

1. Types + parser: `subclassId` on `SkillTree`; validation rules.
2. Character: `subclassId` field, default for existing saves (e.g. match sole tree or first subclass).
3. `lib/`: filter trees by class + subclass; guard spend/learn on allowed trees.
4. Skills UI: subclass switcher + render the right tree(s).
5. YAML: split or add a second warrior subclass tree for testing.

## Design decisions still needed

| Topic | Notes |
| --- | --- |
| Shared vs isolated points | One pool for all class trees vs per-subclass pool |
| Ranks when changing subclass | Wipe, keep but inactive, or block switch if any points spent |
| `subclassId` optional | Single-tree classes omit subclass vs require a default id |
| Cross-tree `requires` | Prerequisites across two subclass trees — likely no for v1 |

## Related docs

- [02-skills.md](../features/02-skills.md) — shipped skill tree and loadout behavior
- [007-config-driven-classes-and-subclasses.md](007-config-driven-classes-and-subclasses.md) — config-owned class list and metadata
- [006-class-combat-resources.md](006-class-combat-resources.md) — per-class resources (may later reference subclass)
- [architecture.md](../architecture.md) — config → `lib/` → Redux → UI

## Why change

- **Spec fantasy** without duplicating classes in code: Arms and Fury share warrior gear and base class but diverge in talents.
- Keeps **tree authoring in YAML** while the runtime knows which graph applies to the current character.