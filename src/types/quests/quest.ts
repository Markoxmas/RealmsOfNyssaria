import type { QuestAssignment } from '@/types/quests/questAssignment'
import type { QuestLorePage } from '@/types/quests/questLoreBlock'
import type { QuestReward } from '@/types/quests/questReward'
import type { ReputationGrant } from '@/types/reputation/reputationGrant'

export type Quest = {
  id: string
  /** Map part id from map.yaml; used for regional quest meta achievements. */
  mapPartId?: string
  title: string
  /** Each entry is one paragraph on the quest detail (objectives) page. */
  description: string[]
  /** Optional paged story shown before the detail page when accepting a quest. */
  lore?: QuestLorePage[]
  assignments: QuestAssignment[]
  rewards: QuestReward[]
  /** Character experience granted on quest completion. */
  exp: number
  /** Standing grants on quest turn-in. */
  reputationRewards?: ReputationGrant[]
}
