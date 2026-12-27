import { describe, expect, it } from 'vitest'
import { parseSkillTreeStatBonuses } from '@/lib/skills/parseSkillTreeStatBonuses'

describe('parseSkillTreeStatBonuses', () => {
  it('parses stat and value entries', () => {
    expect(
      parseSkillTreeStatBonuses([
        { stat: 'critRate', value: 0.1 },
        { stat: 'critDamage', value: 0.2 },
      ]),
    ).toEqual([
      { stat: 'critRate', value: 0.1 },
      { stat: 'critDamage', value: 0.2 },
    ])
  })

  it('returns null when the list is empty', () => {
    expect(parseSkillTreeStatBonuses([])).toBeNull()
  })

  it('returns null when a stat id is unknown', () => {
    expect(parseSkillTreeStatBonuses([{ stat: 'notAStat', value: 1 }])).toBeNull()
  })

  it('returns null when the same stat is listed twice', () => {
    expect(
      parseSkillTreeStatBonuses([
        { stat: 'critRate', value: 0.1 },
        { stat: 'critRate', value: 0.2 },
      ]),
    ).toBeNull()
  })
})
