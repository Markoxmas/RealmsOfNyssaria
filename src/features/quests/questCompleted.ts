import { createAction } from '@reduxjs/toolkit'
import type { QuestReward } from '@/types/quests/questReward'

export const questCompleted = createAction<{
  questId: string
  rewards: QuestReward[]
  exp: number
  /** Quest items removed from inventory on turn-in. */
  consumedItems: QuestReward[]
}>('quests/questCompleted')
