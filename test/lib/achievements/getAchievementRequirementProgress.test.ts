import { describe, expect, it } from 'vitest'
import { createInitialAchievementsState } from '@/lib/achievements/createInitialAchievementsState'
import { getAchievementRequirementProgress } from '@/lib/achievements/getAchievementRequirementProgress'
import type { Achievement } from '@/types/achievements/achievement'
import type { AchievementProgressContext } from '@/types/achievements/achievementProgressContext'

const shorePatrol: Achievement = {
  id: 'shore-patrol',
  name: 'Shore patrol',
  description: 'Kill monkeys and pirates',
  category: 'combat',
  criteria: {
    kind: 'monsterKills',
    requirements: [
      { monsterId: 'monkey', target: 3 },
      { monsterId: 'pirate', target: 3 },
    ],
  },
}

const context: AchievementProgressContext = {
  professionLevelsById: {},
  completedQuestIds: new Set(),
  ownedPetIds: new Set(),
  ownedMountIds: new Set(),
}

describe('getAchievementRequirementProgress', () => {
  it('shows satisfied conditions for multi-requirement achievements', () => {
    const state = createInitialAchievementsState()
    state.monsterKillCountsByMonsterId = { monkey: 3, pirate: 1 }

    const progress = getAchievementRequirementProgress(shorePatrol, state, context)
    expect(progress.displayCurrent).toBe(1)
    expect(progress.displayTarget).toBe(2)
    expect(progress.isUnlocked).toBe(false)
  })

  it('uses numeric progress for a single requirement', () => {
    const state = createInitialAchievementsState()
    state.monsterKillCountsByMonsterId = { monkey: 2 }

    const single: Achievement = {
      ...shorePatrol,
      criteria: {
        kind: 'monsterKills',
        requirements: [{ monsterId: 'monkey', target: 5 }],
      },
    }

    const progress = getAchievementRequirementProgress(single, state, context)
    expect(progress.displayCurrent).toBe(2)
    expect(progress.displayTarget).toBe(5)
    expect(progress.isUnlocked).toBe(false)
  })
})