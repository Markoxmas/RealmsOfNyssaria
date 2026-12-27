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

  it('replaces the base skill id after an upgrade node is learned', () => {
    const known = getKnownSkillIdsFromSkillTrees(defaultSkillTreesConfig.skillTrees, {
      'warrior-crushing-blow': 1,
      'warrior-arcane-bolt': 1,
      'warrior-arcane-bolt-ignite': 1,
    })

    expect(known.has('arcane-bolt')).toBe(false)
    expect(known.has('arcane-bolt-ignite')).toBe(true)
  })

  it('does not grant a skill id for a learned stat-bonus node', () => {
    const known = getKnownSkillIdsFromSkillTrees(defaultSkillTreesConfig.skillTrees, {
      'warrior-crushing-blow': 1,
      'warrior-critical-power': 3,
    })

    expect([...known]).toEqual(['crushing-blow'])
  })
})
