import type { Quest } from '@/types/quests/quest'
import type { QuestReward } from '@/types/quests/questReward'

/** Quest items turned in on completion (collect assignments only). */
export function getQuestItemsToConsume(quest: Quest): QuestReward[] {
  return quest.assignments
    .filter((assignment) => assignment.type === 'collect')
    .map((assignment) => ({
      id: assignment.targetId,
      amount: assignment.amount,
    }))
}
