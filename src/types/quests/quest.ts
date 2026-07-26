import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestReward } from '@/types/quests/questReward'

export type Quest = {
  id: string
  title: string
  /** Each entry is one paragraph of quest story text. */
  description: string[]
  assignments: QuestAssignment[]
  rewards: QuestReward[]
  /** Character experience granted on quest completion. */
  exp: number
}
