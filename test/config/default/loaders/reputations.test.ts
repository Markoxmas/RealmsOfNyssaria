import { describe, expect, it } from 'vitest'
import { defaultReputationsById, defaultReputationsConfig } from '@/config/default/loaders/reputations'

describe('default reputations loader', () => {
  it('loads all configured factions', () => {
    expect(defaultReputationsConfig.reputations.length).toBeGreaterThanOrEqual(6)
    expect(defaultReputationsById['palm-beach-pirates']?.name).toBe('Palm Beach Pirates')
  })

  it('defines eight thresholds per reputation', () => {
    for (const reputation of defaultReputationsConfig.reputations) {
      expect(reputation.levelThresholds).toHaveLength(8)
    }
  })
})