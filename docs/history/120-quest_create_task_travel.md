# 120 — Quest Create task queues travel

**Commit:** `ddb5794` · Tue Dec 29, 2026 · *Queue travel before quest Create task; add improvement plans 001–007.*

## What was done

- **Quest queue** — `createTaskFromQuestAssignment` resolves map places for kill, gather, and collect targets and passes the same `travel` context as map place forms so `tasksSlice` prepends travel when needed.
- **Map helpers** — `findMapPlaceActivityForMonster`, `findMapPlaceActivityForGatherItem`, `createQuestAssignmentTravelContext`.
- **Tests** — Quest assignment and place-finder coverage; pirate quest expects travel before battle.
- **Docs** — [08-quests.md](../features/08-quests.md); improvement plans **001–007** and [plans/README.md](../plans/README.md) index updates.

## Outcome

Accepting a quest and **Create task** for a distant kill or gather no longer starts combat or gathering at the current tile without walking there first.