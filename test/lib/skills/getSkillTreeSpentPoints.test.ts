import { describe, expect, it } from 'vitest'
import { getSkillTreeSpentPoints } from '@/lib/skills/getSkillTreeSpentPoints'

describe('getSkillTreeSpentPoints', () => {
  it('returns 0 when no ranks are spent', () => {
    expect(getSkillTreeSpentPoints({})).toBe(0)
  })

  it('sums ranks across nodes', () => {
    expect(getSkillTreeSpentPoints({ a: 1, b: 2 })).toBe(3)
  })
})
