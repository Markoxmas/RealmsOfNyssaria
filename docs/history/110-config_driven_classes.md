# 110 — Config-driven character classes

**Commit:** `684dfce` · Mon Dec 28, 2026 · *Move warrior/mage/ranger into classes.yaml and drop class damage types.*

## What was done

- **`classes.yaml`** — Catalog with `defaultClassId`, display names, descriptions, and **primaryAttribute** per class; loaded via `parseClassesConfig` and `loaders/classes.ts`.
- **Runtime lookups** — `characterClassLabel`, `getPrimaryAttributeId`, and `isCharacterClassId` read the loaded catalog instead of TypeScript unions and switch tables.
- **Validation** — Equipment and skill-tree parsers accept `knownClassIds` so `classId` references must exist in the class catalog.
- **Removed** — Class-level **damage types** (UI row, battle snapshot field, and helper modules).
- **Starter character** — `createInitialCharacter` uses `defaultClassId` from config.

## Outcome

Classes are data in YAML; gear and trees validate against that catalog. Subclasses remain for a follow-up slice of plan 007.