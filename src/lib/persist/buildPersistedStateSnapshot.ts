import type { RootState } from '@/app/rootReducer'
import { createInitialAchievementsState } from '@/lib/achievements/createInitialAchievementsState'
import { createInitialReputationState } from '@/lib/reputation/createInitialReputationState'
import { persistedSchemaVersion, type PersistedState } from '@/types/persist/persistedState'

/** Collects every slice that should round-trip through localStorage. */
export function buildPersistedStateSnapshot(state: RootState): PersistedState {
  return {
    schemaVersion: persistedSchemaVersion,
    map: state.map,
    character: state.character,
    inventory: state.inventory,
    professions: state.professions,
    tasks: {
      items: state.tasks.items,
      combatProfileFingerprint: state.tasks.combatProfileFingerprint,
    },
    quests: state.quests,
    bosses: state.bosses,
    shops: state.shops,
    skills: state.skills,
    settings: state.settings,
    mounts: state.mounts,
    pets: state.pets,
    achievements: (() => {
      const progress = state.achievements ?? createInitialAchievementsState()
      return {
        monsterKillCountsByMonsterId: progress.monsterKillCountsByMonsterId,
        itemObtainCountsByItemId: progress.itemObtainCountsByItemId,
        itemObtainCountsByItemType: progress.itemObtainCountsByItemType,
        professionGatherUnitsByProfessionId: progress.professionGatherUnitsByProfessionId,
        professionCraftUnitsByProfessionId: progress.professionCraftUnitsByProfessionId,
        unlockedAtByAchievementId: progress.unlockedAtByAchievementId,
        rewardsClaimedAtByAchievementId: progress.rewardsClaimedAtByAchievementId,
      }
    })(),
    reputation: (() => {
      const progress = state.reputation ?? createInitialReputationState()
      return {
        pointsByReputationId: progress.pointsByReputationId,
      }
    })(),
  }
}