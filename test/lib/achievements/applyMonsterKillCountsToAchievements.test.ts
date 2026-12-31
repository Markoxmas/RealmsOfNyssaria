import { describe, expect, it } from 'vitest'
import { applyMonsterKillCountsToAchievements } from '@/lib/achievements/applyMonsterKillCountsToAchievements'
import { createInitialAchievementsState } from '@/lib/achievements/createInitialAchievementsState'
import type { Achievement } from '@/types/achievements/achievement'

const monkeyAchievements: Achievement[] = [
  {
    id: 'palm-i',
    name: 'I',
    description: '1 kill',
    category: 'combat',
    criteria: { kind: 'monsterKills', requirements: [{ monsterId: 'monkey', target: 1 }] },
  },
  {
    id: 'palm-ii',
    name: 'II',
    description: '5 kills',
    category: 'combat',
    criteria: { kind: 'monsterKills', requirements: [{ monsterId: 'monkey', target: 5 }] },
  },
]

describe('applyMonsterKillCountsToAchievements', () => {
  it('tracks lifetime kills and unlocks thresholds', () => {
    const state = createInitialAchievementsState()

    applyMonsterKillCountsToAchievements(state, monkeyAchievements, 'monkey', 5, 1_000)

    expect(state.monsterKillCountsByMonsterId.monkey).toBe(5)
    expect(state.unlockedAtByAchievementId['palm-i']).toBe(1_000)
    expect(state.unlockedAtByAchievementId['palm-ii']).toBe(1_000)
  })
})