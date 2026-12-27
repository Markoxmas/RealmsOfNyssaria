import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getKnownSkillIdsFromSkillTrees } from '@/lib/skills/getKnownSkillIdsFromSkillTrees'

describe('getKnownSkillIdsFromSkillTrees', () => {
  it('returns no skills when no ranks are spent', () => {
    expect(
      getKnownSkillIdsFromSkillTrees(defaultSkillTreesConfig.skillTrees, {}).size,
    ).toBe(0)
  })

  it('includes skill ids for learned nodes', () => {
    const known = getKnownSkillIdsFromSkillTrees(defaultSkillTreesConfig.skillTrees, {
      'warrior-crushing-blow': 1,
    })

    expect([...known]).toEqual(['crushing-blow'])
  })
})
