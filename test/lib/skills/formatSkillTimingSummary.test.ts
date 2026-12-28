import { describe, expect, it } from 'vitest'
import { formatSkillTimingSummary } from '@/lib/skills/formatSkillTimingSummary'
import type { CastingSpellSkill, DotSkill } from '@/types/skills/skill'

describe('formatSkillTimingSummary', () => {
  it('shows CD 0s when cooldown is zero', () => {
    const dot: DotSkill = {
      id: 'ignite',
      name: 'Ignite',
      icon: 'ignite',
      skillType: 'dot',
      cooldown: 0,
      duration: 12_000,
      tickCount: 4,
      baseDmg: 1,
      coefficient: 1,
      scalingStat: 'int',
      resourceCost: 1,
    }

    expect(formatSkillTimingSummary(dot)).toBe('CD 0s · DoT 12s')
  })

  it('shows cast time with zero cooldown', () => {
    const spell: CastingSpellSkill = {
      id: 'bolt',
      name: 'Bolt',
      icon: 'bolt',
      skillType: 'casting-spell',
      cooldown: 0,
      duration: 3000,
      baseDmg: 1,
      coefficient: 1,
      scalingStat: 'int',
      resourceCost: 1,
    }

    expect(formatSkillTimingSummary(spell)).toBe('CD 0s · Cast 3s')
  })
})
