import { describe, expect, it } from 'vitest'
import { applyItemObtainCountsToAchievements } from '@/lib/achievements/applyItemObtainCountsToAchievements'
import { createInitialAchievementsState } from '@/lib/achievements/createInitialAchievementsState'
import type { Achievement } from '@/types/achievements/achievement'

const palmLogAchievements: Achievement[] = [
  {
    id: 'palm-i',
    name: 'I',
    description: '1 log',
    category: 'gathering',
    criteria: {
      kind: 'itemsObtained',
      requirements: [{ itemId: 'palm-log', target: 1 }],
    },
  },
  {
    id: 'palm-ii',
    name: 'II',
    description: '5 logs',
    category: 'gathering',
    criteria: {
      kind: 'itemsObtained',
      requirements: [{ itemId: 'palm-log', target: 5 }],
    },
  },
]

describe('applyItemObtainCountsToAchievements', () => {
  it('tracks lifetime obtains separately from current inventory', () => {
    const state = createInitialAchievementsState()

    applyItemObtainCountsToAchievements(
      state,
      palmLogAchievements,
      [{ itemId: 'palm-log', amount: 10 }],
      1_000,
    )
    expect(state.itemObtainCountsByItemId['palm-log']).toBe(10)
    expect(state.unlockedAtByAchievementId['palm-i']).toBe(1_000)
    expect(state.unlockedAtByAchievementId['palm-ii']).toBe(1_000)
  })
})