# 145 — Achievement item rewards

**Commit:** `db6b06f` · Fri Jan 1, 2027 · *Add claimable item rewards on achievements.*

## What was done

- **`achievements.yaml`** — Optional `rewardItem` (`id`, `amount`) on achievements; sample grants on monkey slayer tiers.
- **Config / types** — `AchievementItemReward` parsing and validation against the items pack.
- **Redux** — `rewardsClaimedAtByAchievementId` persisted with achievements progress; `claimAchievementReward` adds items via inventory once per achievement.
- **UI** — Achievement cards show a compact reward icon and **Claim** after unlock; the reward row hides after claim.
- **Docs** — `docs/features/10-achievements.md`; removed shipped plan `docs/plans/013-achievement-rewards.md`.

## Outcome

Completed achievements with configured loot can be claimed from the Character → Achievements tab; claim state survives saves.