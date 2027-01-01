# 143 — Reputation grants from YAML content

**Commit:** `f769de5` · Fri Jan 1, 2027 · *Wire reputation grants from kills, gather, craft, and quests.*

## What was done

- **Grant model** — Shared `reputationId` + `amount` parsing; `applyReputationGrantsToState` in the reputation Redux slice on `battleKillsCompleted`, `gatherUnitsCompleted`, `craftUnitsCompleted`, and `questCompleted`.
- **Content YAML** — `reputationOnKill` (monkeys), `reputationOnGather` (palm logs), `reputationOnCraft` (sand bars), `reputationRewards` (Pirate Trouble); sample +600 / −600 steps for easy tier testing.
- **Craft pipeline** — `craftUnitsCompleted` carries `craftId` for recipe lookup.
- **Tests + docs** — Slice and lib tests, test config YAML mirrors; updated `docs/features/14-reputation.md`.

## Outcome

Standing changes from combat, woodcutting, smithing, and quest turn-in without new code per faction; designers extend YAML only.