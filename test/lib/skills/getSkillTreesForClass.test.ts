import { describe, expect, it } from 'vitest'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'
import { getSkillTreesForClass } from '@/lib/skills/getSkillTreesForClass'

describe('getSkillTreesForClass', () => {
  it('returns trees that match the character class', () => {
    const trees = getSkillTreesForClass(defaultSkillTreesConfig.skillTrees, 'mage')
    expect(trees.map((tree) => tree.id)).toEqual(['dark-mage', 'elemental-mage'])
  })

  it('returns warrior subclass trees', () => {
    expect(
      getSkillTreesForClass(defaultSkillTreesConfig.skillTrees, 'warrior').map((tree) => tree.id),
    ).toEqual(['protector', 'berserker'])
  })
})
