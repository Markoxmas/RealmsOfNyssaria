# 010 — Combat test suite performance

**Status:** Planned  
**Context:** Skills-only combat (no auto-attack). Several tests assumed basic attacks or run long multi-kill battle re-simulations.

## Problem

- Fights without a **damage skill** in the loadout can run until `maxBattleEvents` (1000) instead of ending quickly.
- **Buff-only** or **low-DPS** setups against **high-HP** test monsters (`createTestMonsterCombatant` defaults) produce hundreds of sim steps per fight.
- **`logBattlePlanToConsole`** runs in Vitest (`import.meta.env.DEV`) and dumps every event plus raw JSON, slowing full-suite I/O.
- **`reconcileCombatTasksAfterCharacterChange`** tests simulate **8–12** weak-character kills then full queue re-sim — currently **`describe.skip`** in `test/lib/tasks/reconcileCombatTasksAfterCharacterChange.test.ts`.

## Goals

1. Re-enable skipped reconcile tests with a **fast, faithful** setup (few kills, `createTestBattleCharacter` + `defaultTestSkillLoadout`, or mid-fight fixture with minimal remaining kills).
2. Audit battle tests that pass **utility-only** loadouts (e.g. Battle Shout alone); add a damage skill or slash monster HP for the scenario under test.
3. Silence or gate battle plan logging during tests (`import.meta.env.MODE === 'test'` or env flag).
4. Document convention: **`defaultTestSkillLoadout`** / **`createTestMonsterCombatant`** (or low-HP overrides) for any test that calls `simulateBattle` / `simulateBattleTask` / queue reschedule.

## Non-goals

- Changing combat rules or `maxBattleEvents` for production.
- Rewriting the entire test suite in one pass.

## Suggested tasks

- [ ] Unskip `reconcileCombatTasksAfterCharacterChange` with `amount: 2`, strong baseline character, assert same behaviors.
- [ ] Fix `simulateBattleBuffs` / `simulateBattleChannels` cases that grind on 10k HP without a finisher skill.
- [ ] Disable `logBattlePlanToConsole` in test mode; keep optional flag for local debug.
- [ ] Add a short note to `write-tests` skill or `AGENTS.md` test helpers section about skills-only battle sims.

## References

- Helpers: `test/helpers/defaultTestSkillLoadout.ts`, `createTestBattleCharacter.ts`, `createTestMonsterCombatant.ts`
- History: [127](../history/127-skills_only_combat_mage_starter.md)