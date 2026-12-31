import { describe, expect, it } from 'vitest'
import { applyMonsterKillCountsToAchievements } from '@/lib/achievements/applyMonsterKillCountsToAchievements'
import { createInitialAchievementsState } from '@/lib/achievements/createInitialAchievementsState'
import type { Achievement } from '@/types/achievements/achievement'

const monkeyAchievements: Achievement[] = [
  {
    id: 'monkey-i',
    name: 'I',
    description: '1 monkey',
    category: 'combat',
    criteria: { kind: 'monsterKills', monsterId: 'monkey', target: 1 },
  },
  {
    id: 'monkey-ii',
    name: 'II',
    description: '5 monkeys',
    category: 'combat',
    criteria: { kind: 'monsterKills', monsterId: 'monkey', target: 5 },
  },
]

describe('applyMonsterKillCountsToAchievements', () => {
  it('increments kill count and unlocks achievements that meet thresholds', () => {
    const state = createInitialAchievementsState()

    applyMonsterKillCountsToAchievements(state, monkeyAchievements, 'monkey', 3, 5_000)
    expect(state.monsterKillCountsByMonsterId.monkey).toBe(3)
    expect(state.unlockedAtByAchievementId['monkey-i']).toBe(5_000)
    expect(state.unlockedAtByAchievementId['monkey-ii']).toBeUndefined()

    applyMonsterKillCountsToAchievements(state, monkeyAchievements, 'monkey', 2, 6_000)
    expect(state.monsterKillCountsByMonsterId.monkey).toBe(5)
    expect(state.unlockedAtByAchievementId['monkey-ii']).toBe(6_000)
  })

  it('does not change unlock timestamps once set', () => {
    const state = createInitialAchievementsState()
    applyMonsterKillCountsToAchievements(state, monkeyAchievements, 'monkey', 10, 1_000)

    applyMonsterKillCountsToAchievements(state, monkeyAchievements, 'monkey', 5, 9_000)
    expect(state.unlockedAtByAchievementId['monkey-i']).toBe(1_000)
    expect(state.unlockedAtByAchievementId['monkey-ii']).toBe(1_000)
  })
})