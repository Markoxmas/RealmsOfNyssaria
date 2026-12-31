import type { ItemsObtainedAchievementCriteria } from '@/types/achievements/itemsObtainedAchievementCriteria'
import type { ItemsObtainedByTypeAchievementCriteria } from '@/types/achievements/itemsObtainedByTypeAchievementCriteria'
import type { MapPartQuestsCompletedAchievementCriteria } from '@/types/achievements/mapPartQuestsCompletedAchievementCriteria'
import type { MonsterKillsAchievementCriteria } from '@/types/achievements/monsterKillsAchievementCriteria'
import type { MountsOwnedAchievementCriteria } from '@/types/achievements/mountsOwnedAchievementCriteria'
import type { MountsOwnedCountAchievementCriteria } from '@/types/achievements/mountsOwnedCountAchievementCriteria'
import type { PetsOwnedAchievementCriteria } from '@/types/achievements/petsOwnedAchievementCriteria'
import type { PetsOwnedCountAchievementCriteria } from '@/types/achievements/petsOwnedCountAchievementCriteria'
import type { ProfessionCraftUnitsAchievementCriteria } from '@/types/achievements/professionCraftUnitsAchievementCriteria'
import type { ProfessionGatherUnitsAchievementCriteria } from '@/types/achievements/professionGatherUnitsAchievementCriteria'
import type { ProfessionLevelAchievementCriteria } from '@/types/achievements/professionLevelAchievementCriteria'
import type { QuestCompletedAchievementCriteria } from '@/types/achievements/questCompletedAchievementCriteria'

export type AchievementCriteria =
  | MonsterKillsAchievementCriteria
  | ItemsObtainedAchievementCriteria
  | ItemsObtainedByTypeAchievementCriteria
  | ProfessionLevelAchievementCriteria
  | ProfessionGatherUnitsAchievementCriteria
  | ProfessionCraftUnitsAchievementCriteria
  | QuestCompletedAchievementCriteria
  | MapPartQuestsCompletedAchievementCriteria
  | PetsOwnedAchievementCriteria
  | MountsOwnedAchievementCriteria
  | PetsOwnedCountAchievementCriteria
  | MountsOwnedCountAchievementCriteria