import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getSkillTreeStatBonuses } from '@/lib/skills/getSkillTreeStatBonuses'

describe('getSkillTreeStatBonuses', () => {
  it('returns empty bonuses when no stat-bonus ranks are spent', () => {
    const bonuses = getSkillTreeStatBonuses(defaultSkillTreesConfig.skillTrees, {
      'warrior-crushing-blow': 1,
    })

    expect(bonuses.critRate).toBe(0)
    expect(bonuses.critDamage).toBe(0)
  })

  it('scales Critical Power bonuses by ranks spent', () => {
    const bonuses = getSkillTreeStatBonuses(defaultSkillTreesConfig.skillTrees, {
      'warrior-critical-power': 3,
    })

    expect(bonuses.critRate).toBeCloseTo(0.3)
    expect(bonuses.critDamage).toBeCloseTo(0.6)
  })

  it('applies the full bonus at max ranks', () => {
    const bonuses = getSkillTreeStatBonuses(defaultSkillTreesConfig.skillTrees, {
      'warrior-critical-power': 5,
    })

    expect(bonuses.critRate).toBeCloseTo(0.5)
    expect(bonuses.critDamage).toBeCloseTo(1)
  })
})
