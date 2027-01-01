import { describe, expect, it } from 'vitest'
import { getReputationStandingProgress } from '@/lib/reputation/getReputationStandingProgress'
import type { Reputation } from '@/types/reputation/reputation'

const sampleReputation: Reputation = {
  id: 'test-faction',
  name: 'Test Faction',
  description: 'For tests.',
  levelThresholds: [-36000, -6000, -3000, 0, 3000, 9000, 21000, 42000],
}

describe('getReputationStandingProgress', () => {
  it('computes tier progress toward the next level', () => {
    const progress = getReputationStandingProgress(sampleReputation, 5000)

    expect(progress.levelLabel).toBe('Friendly')
    expect(progress.tierMinPoints).toBe(3000)
    expect(progress.tierMaxPoints).toBe(9000)
    expect(progress.pointsIntoTier).toBe(2000)
    expect(progress.pointsNeededForTier).toBe(6000)
    expect(progress.isMaxLevel).toBe(false)
  })

  it('marks Exalted at the cap threshold', () => {
    const progress = getReputationStandingProgress(sampleReputation, 42_000)

    expect(progress.levelLabel).toBe('Exalted')
    expect(progress.isMaxLevel).toBe(true)
    expect(progress.tierMaxPoints).toBeNull()
  })
})