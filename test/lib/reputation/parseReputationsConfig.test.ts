import { describe, expect, it } from 'vitest'
import { parseReputationsConfig } from '@/lib/reputation/parseReputationsConfig'

const validThresholds = [-36000, -6000, -3000, 0, 3000, 9000, 21000, 42000]

describe('parseReputationsConfig', () => {
  it('parses a valid reputations catalog', () => {
    const config = parseReputationsConfig(`
reputations:
  - id: test-faction
    name: Test
    description: Sample faction.
    levelThresholds: [${validThresholds.join(', ')}]
`)

    expect(config.reputations).toHaveLength(1)
    expect(config.reputations[0].levelThresholds).toEqual(validThresholds)
  })

  it('rejects non-increasing thresholds', () => {
    expect(() =>
      parseReputationsConfig(`
reputations:
  - id: bad
    name: Bad
    description: Invalid thresholds.
    levelThresholds: [0, 0, 1, 2, 3, 4, 5, 6]
`),
    ).toThrow(/strictly increasing/)
  })
})