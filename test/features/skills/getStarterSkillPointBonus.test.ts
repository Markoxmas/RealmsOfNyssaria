import { describe, expect, it } from 'vitest'
import { starterSkillPointCount, starterSkillPointsEnabled } from '@/app/starterSkillPointsEnabled'
import { getStarterSkillPointBonus } from '@/features/skills/getStarterSkillPointBonus'

describe('getStarterSkillPointBonus', () => {
  it('returns enough bonus points for a level 1 character to start with the starter count', () => {
    if (!starterSkillPointsEnabled) {
      expect(getStarterSkillPointBonus()).toBe(0)
      return
    }

    expect(getStarterSkillPointBonus()).toBe(starterSkillPointCount - 1)
  })
})
