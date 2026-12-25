import { describe, expect, it } from 'vitest'
import { formatSkillCooldownSeconds } from '@/lib/battle/formatSkillCooldownSeconds'

describe('formatSkillCooldownSeconds', () => {
  it('returns null when the skill is ready', () => {
    expect(formatSkillCooldownSeconds(0)).toBeNull()
  })

  it('rounds remaining cooldown up to whole seconds', () => {
    expect(formatSkillCooldownSeconds(1)).toBe('1')
    expect(formatSkillCooldownSeconds(1_000)).toBe('1')
    expect(formatSkillCooldownSeconds(1_001)).toBe('2')
  })
})
