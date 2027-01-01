import type { AchievementItemReward } from '@/types/achievements/achievementItemReward'
import type { Item } from '@/types/items/item'

export function parseAchievementItemReward(
  value: unknown,
  achievementId: string,
  itemsById: Readonly<Record<string, Item>>,
): AchievementItemReward {
  if (typeof value !== 'object' || value === null) {
    throw new Error(`Achievement "${achievementId}" rewardItem must be an object with id and amount.`)
  }

  const reward = value as Record<string, unknown>
  if (typeof reward.id !== 'string' || reward.id.length === 0) {
    throw new Error(`Achievement "${achievementId}" rewardItem requires a non-empty id.`)
  }

  if (!itemsById[reward.id]) {
    throw new Error(`Achievement "${achievementId}" rewardItem references unknown item "${reward.id}".`)
  }

  if (typeof reward.amount !== 'number' || !Number.isInteger(reward.amount) || reward.amount < 1) {
    throw new Error(`Achievement "${achievementId}" rewardItem amount must be a positive integer.`)
  }

  return { id: reward.id, amount: reward.amount }
}