import { describe, expect, it } from 'vitest'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'

describe('defaultSkillTreesConfig', () => {
  it('places every configured skill on the warrior tree', () => {
    const tree = defaultSkillTreesConfig.skillTrees.find((entry) => entry.id === 'warrior')
    expect(tree).toBeDefined()

    const treeSkillIds = new Set(
      tree!.nodes.flatMap((node) =>
        node.type === 'learn-skill' ? [node.skillId] : [node.grantsSkillId],
      ),
    )
    for (const skill of defaultSkillsConfig.skills) {
      expect(treeSkillIds.has(skill.id)).toBe(true)
    }
  })
})
