import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestLorePage } from '@/types/quests/questLoreBlock'
import type { QuestReward } from '@/types/quests/questReward'

export type Quest = {
  id: string
  title: string
  /** Each entry is one paragraph on the quest detail (objectives) page. */
  description: string[]
  /** Optional paged story shown before the detail page when accepting a quest. */
  lore?: QuestLorePage[]
  assignments: QuestAssignment[]
  rewards: QuestReward[]
  /** Character experience granted on quest completion. */
  exp: number
}
