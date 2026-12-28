import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getSkillTreeForSubclass } from '@/lib/skills/getSkillTreeForSubclass'

describe('getSkillTreeForSubclass', () => {
  it('returns the tree for the matching class and subclass', () => {
    const tree = getSkillTreeForSubclass(
      defaultSkillTreesConfig.skillTrees,
      'mage',
      'dark-mage',
    )

    expect(tree?.id).toBe('dark-mage')
  })

  it('returns undefined when the subclass does not match the class', () => {
    expect(
      getSkillTreeForSubclass(defaultSkillTreesConfig.skillTrees, 'mage', 'protector'),
    ).toBeUndefined()
  })
})
