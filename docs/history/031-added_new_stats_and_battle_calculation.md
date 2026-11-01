# 031 — Added new stats and battle calculation

**Commit:** `7122543` · Fri Jul 25, 2026 · *Added new stats and battle calculation*

## What was done

Combat stats drive simulation (beyond flat HP/damage).

- **Character** — `createInitialCharacter`, **`recalculateCharacterCombatStats`**, attack interval scaling.
- **Battle** — Crit, block, bloodsuck heal, incoming damage pipeline; combatants built from character/monster.
- **Simulation** — Richer event outcomes tied to stats.

## Outcome

Fights use derived ATK/DEF-style combat; character state feeds the battle engine.
