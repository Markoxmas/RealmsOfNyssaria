# 140 — Pet kill reward rate buffs

**Commit:** `34544ed` · Thu Jan 1, 2027 · *Add kill EXP and gold rate stats from pet buffs.*

## What was done

- **Character** — Hidden `killExpRate` / `killGoldRate` on the character (not shown on the Character page); recomputed from active pet buff `rewardModifiers` alongside combat stat recalc.
- **Battle lib** — `applyKillExpRateBonus` / `applyKillGoldRateBonus` and live `computeKillExpRewardAmount`; wired through battle, boss, and dungeon sims plus kill EXP sync.
- **Pets config** — YAML `rewardModifiers` on buff abilities; **Starling Familiar → Mentor's Chorus** (+500% kill EXP) and **Iron Beetle → Coin Hoard** (+500% kill gold) for testing.
- **Docs** — [docs/features/05-companions.md](../features/05-companions.md) documents monster-kill-only scope and test pets.

## Outcome

Activating those pet buffs multiplies EXP and gold from monster kills only; quests, sales, and gather loot are unchanged.