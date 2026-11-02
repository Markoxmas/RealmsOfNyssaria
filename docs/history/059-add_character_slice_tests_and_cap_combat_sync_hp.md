# 059 — Character slice tests and combat sync HP cap

**Commit:** `fe86c82` · Mon Nov 2, 2026 · *Add character slice tests and cap combat sync HP.*

## What was done

Automated coverage for character Redux behavior and a small sync fix.

- **`test/features/character/characterSlice.test.ts`** — Equip, replace, full-slot gear, unequip, battle/quest EXP and level-up, `characterCombatSynced`, selectors; equip guard cases via **`equipItemFromInventory`**.
- **`test/helpers/createCharacterTestStore.ts`** — Character + inventory store for thunk tests.
- **`characterSlice`** — **`characterCombatSynced`** caps current HP at synced max HP.
- **`.gitignore`** — Ignores local **`docs/tmp-tests.md`** scratch notes.

## Outcome

Character slice regressions are caught in CI locally via `npm test`; battle HP sync cannot set current HP above max.
