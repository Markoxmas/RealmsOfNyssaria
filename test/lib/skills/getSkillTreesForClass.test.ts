import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getSkillTreesForClass } from '@/lib/skills/getSkillTreesForClass'

describe('getSkillTreesForClass', () => {
  it('returns trees that match the character class', () => {
    const trees = getSkillTreesForClass(defaultSkillTreesConfig.skillTrees, 'mage')
    expect(trees.map((tree) => tree.id)).toEqual(['warrior'])
  })

  it('returns an empty list when the class has no tree', () => {
    expect(getSkillTreesForClass(defaultSkillTreesConfig.skillTrees, 'warrior')).toEqual([])
  })
})
