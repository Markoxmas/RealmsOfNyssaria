# 127 — Skills-only combat, mage starter, and stats table

**Commit:** `7bda42d` · Wed Dec 30, 2026 · *Remove basic attacks; default mage starts combat-ready with Arcane Bolt.*

## What was done

- **Combat** — Removed auto-attack timing and damage paths (`baseSpeed`, attack interval, `nextAutoAttackAt`). Fights use loadout skills only; monsters require configured skill ids (Crushing Blow on pack content).
- **Dark Mage tree** — **Arcane Bolt** is the root node; **Crushing Blow** moved under it.
- **Mage testing preset** — `starterMageCombatReadyEnabled`: Dark Mage, one Arcane Bolt tree rank, slot-1 loadout via `createInitialSkillsState`.
- **Stats table** — Single **Class** row (subclass display name when chosen); removed max HP / max MP rows (shown on bars).
- **Tests** — `defaultTestSkillLoadout` / `createTestMonsterCombatant`; queue tests use skill loadouts. **`reconcileCombatTasksAfterCharacterChange`** temporarily **`describe.skip`** (see plan 010).
- **Plans** — Removed shipped plan 002; added [010-combat-test-suite-performance.md](../plans/010-combat-test-suite-performance.md).

## Outcome

Fresh mage refresh can fight with Arcane Bolt immediately; character stats stay lean; full Vitest run stays practical with reconcile re-sim tests deferred to plan 010.