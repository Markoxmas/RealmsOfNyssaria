import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'
import type { AchievementsState } from '@/types/achievements/achievementsState'

export type AchievementRequirementProgress = {
  displayCurrent: number
  displayTarget: number
  isUnlocked: boolean
}

type RequirementEval = {
  raw: number
  target: number
}

function evaluateRequirement(
  achievement: Achievement,
  requirementIndex: number,
  achievementsState: AchievementsState,
  context: AchievementProgressContext,
): RequirementEval | null {
  const { criteria } = achievement

  switch (criteria.kind) {
    case 'monsterKills': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = achievementsState.monsterKillCountsByMonsterId[requirement.monsterId] ?? 0
      return { raw, target: requirement.target }
    }
    case 'itemsObtained': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = achievementsState.itemObtainCountsByItemId[requirement.itemId] ?? 0
      return { raw, target: requirement.target }
    }
    case 'itemsObtainedByType': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = achievementsState.itemObtainCountsByItemType[requirement.itemType] ?? 0
      return { raw, target: requirement.target }
    }
    case 'professionLevel': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = context.professionLevelsById[requirement.professionId] ?? 1
      return { raw, target: requirement.target }
    }
    case 'professionGatherUnits': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw =
        achievementsState.professionGatherUnitsByProfessionId[requirement.professionId] ?? 0
      return { raw, target: requirement.target }
    }
    case 'professionCraftUnits': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw =
        achievementsState.professionCraftUnitsByProfessionId[requirement.professionId] ?? 0
      return { raw, target: requirement.target }
    }
    case 'questCompleted': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = context.completedQuestIds.has(requirement.questId) ? 1 : 0
      return { raw, target: 1 }
    }
    case 'mapPartQuestsCompleted': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = context.completedQuestIds.has(requirement.questId) ? 1 : 0
      return { raw, target: 1 }
    }
    case 'petsOwned': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = context.ownedPetIds.has(requirement.petId) ? 1 : 0
      return { raw, target: 1 }
    }
    case 'mountsOwned': {
      const requirement = criteria.requirements[requirementIndex]
      if (!requirement) {
        return null
      }

      const raw = context.ownedMountIds.has(requirement.mountId) ? 1 : 0
      return { raw, target: 1 }
    }
    case 'petsOwnedCount': {
      if (requirementIndex !== 0) {
        return null
      }

      const raw = context.ownedPetIds.size
      return { raw, target: criteria.target }
    }
    case 'mountsOwnedCount': {
      if (requirementIndex !== 0) {
        return null
      }

      const raw = context.ownedMountIds.size
      return { raw, target: criteria.target }
    }
    default: {
      const _exhaustive: never = criteria
      return _exhaustive
    }
  }
}

function getRequirementCount(achievement: Achievement): number {
  const { criteria } = achievement

  switch (criteria.kind) {
    case 'monsterKills':
    case 'itemsObtained':
    case 'itemsObtainedByType':
    case 'professionLevel':
    case 'professionGatherUnits':
    case 'professionCraftUnits':
    case 'questCompleted':
    case 'mapPartQuestsCompleted':
    case 'petsOwned':
    case 'mountsOwned':
      return criteria.requirements.length
    case 'petsOwnedCount':
    case 'mountsOwnedCount':
      return 1
    default: {
      const _exhaustive: never = criteria
      return _exhaustive
    }
  }
}

export function getAchievementRequirementProgress(
  achievement: Achievement,
  achievementsState: AchievementsState,
  context: AchievementProgressContext,
): AchievementRequirementProgress {
  const requirementCount = getRequirementCount(achievement)
  const evaluations: RequirementEval[] = []

  for (let index = 0; index < requirementCount; index += 1) {
    const evaluation = evaluateRequirement(achievement, index, achievementsState, context)
    if (evaluation) {
      evaluations.push(evaluation)
    }
  }

  if (evaluations.length === 0) {
    return { displayCurrent: 0, displayTarget: 1, isUnlocked: false }
  }

  const satisfiedCount = evaluations.filter((entry) => entry.raw >= entry.target).length
  const isUnlocked = satisfiedCount === evaluations.length

  if (evaluations.length === 1) {
    const entry = evaluations[0]
    if (!entry) {
      return { displayCurrent: 0, displayTarget: 1, isUnlocked: false }
    }

    return {
      displayCurrent: Math.min(entry.raw, entry.target),
      displayTarget: entry.target,
      isUnlocked,
    }
  }

  return {
    displayCurrent: satisfiedCount,
    displayTarget: evaluations.length,
    isUnlocked,
  }
}
