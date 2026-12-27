import { describe, expect, it } from 'vitest'
import { formatSkillTreeStatBonusLine } from '@/lib/skills/formatSkillTreeStatBonusLine'

describe('formatSkillTreeStatBonusLine', () => {
  it('keeps a full crit-damage bonus as a percent when the total reaches 1', () => {
    expect(formatSkillTreeStatBonusLine({ stat: 'critDamage', value: 0.2 }, 5)).toBe(
      '+100% Critical Damage',
    )
  })

  it('scales a flat stat bonus by ranks spent', () => {
    expect(formatSkillTreeStatBonusLine({ stat: 'atk', value: 2 }, 3)).toBe('+6 ATK')
  })
})
