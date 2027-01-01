import { describe, expect, it } from 'vitest'
import { getReputationLevelIndex } from '@/lib/reputation/getReputationLevelIndex'

const sampleThresholds = [-36000, -6000, -3000, 0, 3000, 9000, 21000, 42000]

describe('getReputationLevelIndex', () => {
  it('returns Hated for deep negative standing', () => {
    expect(getReputationLevelIndex(-20_000, sampleThresholds)).toBe(0)
  })

  it('returns Hostile between hostile and unfriendly thresholds', () => {
    expect(getReputationLevelIndex(-5000, sampleThresholds)).toBe(1)
  })

  it('returns Neutral at zero points', () => {
    expect(getReputationLevelIndex(0, sampleThresholds)).toBe(3)
  })

  it('returns Friendly in the mid tier', () => {
    expect(getReputationLevelIndex(5000, sampleThresholds)).toBe(4)
  })

  it('returns Exalted at max threshold and beyond', () => {
    expect(getReputationLevelIndex(42_000, sampleThresholds)).toBe(7)
    expect(getReputationLevelIndex(99_999, sampleThresholds)).toBe(7)
  })
})