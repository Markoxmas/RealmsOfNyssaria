# 067 — Thunk and app store tests

**Commit:** b41abd7 · Tue Nov 10, 2026 · *Add Redux thunk and app store tests.*

## What was done

- **`test/helpers/createAppTestStore.ts`** — Multi-slice test store for quest/craft thunks.
- **Thunk tests** — `equipItemFromInventory`, `unequipItemFromSlot`, `queueCraftFromInventory`, `completeQuest`, `createTaskFromQuestAssignment`.
- **`test/app/store.test.ts`** — Root state shape, dispatch wiring, hydration when `persistEnabled` is mocked true.
- **`test/app/persistEnabled.test.ts`** — Default flag is off in dev.

## Outcome

All five `AppThunk` flows and the configured Redux store (including optional persistence hydration) are regression-tested via `npm test`.
