# 007 — Config-driven classes and subclasses

**Status:** Implemented — classes and subclasses live in `classes.yaml`; equipment validates `classId`; skill trees validate `subclassId`.

## Problem (today)

- **Classes** are fixed in TypeScript: `CharacterClassId = 'warrior' | 'mage' | 'ranger'` in `src/types/character/characterClassId.ts`.
- **Display names**, **primary attributes**, **damage types**, level-up growth, and equip rules reference that closed set (`characterClassLabel`, `getPrimaryAttributeId`, `getClassDamageType`, `isCharacterClassId`, etc.).
- **Initial character** is hardcoded to `warrior` in `createInitialCharacter.ts`.
- **Config** already uses `classId` strings on equipment and skill trees, but invalid ids are only caught indirectly (types, parsers, or runtime checks) — there is no single **authoritative class catalog** in YAML.
- **Subclasses** do not exist in code yet; [002-skill-trees.md](002-skill-trees.md) will add `subclassId` on trees and character. Subclass **names and roster** should not be a second hardcoded list.

## Direction (target)

Introduce **`classes.yaml`** (name **to be refined**) under `src/config/default/yaml/` as the source of truth for **classes** and their **subclasses**, loaded like other packs. Runtime code resolves labels, combat rules, and UI from config instead of `switch (classId)` tables.

### Config shape (conceptual)

```yaml
classes:
  - id: warrior
    name: Warrior
    description: …
  # optional combat metadata (may overlap with plan 006):
    primaryAttribute: str
    damageType: physical
    subclasses:
      - id: arms
        name: Arms
        description: …
      - id: fury
        name: Fury
        description: …

  - id: mage
    name: Mage
    primaryAttribute: int
    damageType: magical
    subclasses:
      - id: frost
        name: Frost
```

**To be decided** during implementation:

- Flat `subclasses:` list vs nested under each class.
- Whether **every** class must declare at least one subclass (default subclass id for single-tree classes).
- Icons, colors, Book of Knowledge entries, and nav copy sourced from the same file or linked asset ids.

### Validation at load time

- Class and subclass **ids** are unique, stable strings (kebab-case to match existing YAML).
- `primaryAttribute`, `damageType`, and other enums reference allowed values defined once in `lib/` or schema types generated from config.
- **Equipment** `classId`, **skill tree** `classId` / `subclassId`, and **character** `classId` / `subclassId` must reference ids present in the class catalog (fail loud in dev, safe defaults in prod — **to be decided**).
- Migration when a class or subclass is **removed** from config: strip invalid equipment eligibility, ignore orphan tree ranks — align with save migration in [005-full-save-persistence.md](005-full-save-persistence.md).

### Code changes

| Area | Today | Target |
| --- | --- | --- |
| Types | `CharacterClassId` union | String id + `isCharacterClassId` reads config set (or branded type after load) |
| Labels | `characterClassLabel` map | Lookup from `classes` config (+ subclass label helper) |
| Combat stats | `getPrimaryAttributeId`, `getClassDamageType` | Config-driven per class (subclass overrides **optional**, later) |
| New character | Hardcoded `warrior` | Default class id from config flag or game settings YAML |
| Parsers | Comments listing warrior \| mage \| ranger | Validate against loaded class ids |

Keep **pure logic** in `src/lib/`; expose loaded config through existing config modules; Redux character slice still stores **ids**, not full class objects.

### UI and content

- Character sheet **Class** row uses config **name**.
- Skills subclass picker (from plan 002) lists **subclasses** for the current class from config.
- Book of Knowledge / tooltips that say “Warrior only” use config labels.
- Optional: character creation flow to pick class (out of scope until product asks).

### Relationship to other plans

- **[002-skill-trees.md](002-skill-trees.md)** — adds subclass on character and trees; should use **subclass ids from this config**, not hardcoded lists.
- **[006-class-combat-resources.md](006-class-combat-resources.md)** — per-class (and maybe per-subclass) resource bindings should reference the same class catalog.
- **[005-full-save-persistence.md](005-full-save-persistence.md)** — persist `classId` / `subclassId` strings; migrate when catalog changes.

### Suggested implementation order

1. YAML schema + parser + types (`ClassesConfig`, `GameClass`, `GameSubclass`).
2. Wire into app config load; tests with fixture YAML.
3. Replace `characterClassLabel`, `isCharacterClassId`, primary attribute and damage type lookups.
4. Validate equipment and skill tree YAML against catalog at build or load.
5. Default character class from config; document how to add a new class without editing TypeScript unions.

### Out of scope (first delivery)

- Fully procedural or moddable class kits without rebuild.
- Subclass-specific base attributes or starting gear tables (can follow in same file later).
- Renaming ids in production saves without migration tooling.

## Related docs

- [01-character.md](../features/01-character.md) — class and stats (update when behavior changes)
- [architecture.md](../architecture.md) — config layout
- [002-skill-trees.md](002-skill-trees.md) — subclass trees
- [006-class-combat-resources.md](006-class-combat-resources.md) — resources per class

## Why change

- **Designers** can add or rename classes and subclasses in YAML without touching TypeScript unions.
- **One validation hub** for every `classId` / `subclassId` in items, trees, and saves.
- Matches the project rule: **world rules in YAML**, not hardcoded in React or scattered maps.