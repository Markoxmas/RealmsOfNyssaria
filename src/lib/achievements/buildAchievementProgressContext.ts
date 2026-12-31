import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'
import type { QuestEntry } from '@/types/quests/questEntry'
import type { ProfessionProgress } from '@/types/professions/professionProgress'

type BuildAchievementProgressContextInput = {
  professionProgressById: Record<string, ProfessionProgress>
  questEntriesById: Record<string, QuestEntry>
  ownedPetIds: string[]
  ownedMountIds: string[]
}

export function buildAchievementProgressContext(
  input: BuildAchievementProgressContextInput,
): AchievementProgressContext {
  const professionLevelsById: Record<string, number> = {}
  for (const [professionId, progress] of Object.entries(input.professionProgressById)) {
    professionLevelsById[professionId] = progress.level
  }

  const completedQuestIds = new Set<string>()
  for (const [questId, entry] of Object.entries(input.questEntriesById)) {
    if (entry.status === 'completed') {
      completedQuestIds.add(questId)
    }
  }

  return {
    professionLevelsById,
    completedQuestIds,
    ownedPetIds: new Set(input.ownedPetIds),
    ownedMountIds: new Set(input.ownedMountIds),
  }
}