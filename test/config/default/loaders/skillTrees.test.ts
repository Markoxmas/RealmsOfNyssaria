import { describe, expect, it } from 'vitest'
import { defaultSkillsConfig } from '@/config/default/loaders/skills'
import { defaultSkillTreesConfig } from '@/config/default/loaders/skillTrees'

describe('defaultSkillTreesConfig', () => {
  it('places every configured skill on the warrior tree', () => {
    const tree = defaultSkillTreesConfig.skillTrees.find((entry) => entry.id === 'warrior')
    expect(tree).toBeDefined()

    const treeSkillIds = new Set(
      tree!.nodes.flatMap((node) => {
        if (node.type === 'learn-skill') {
          return [node.skillId]
        }
        if (node.type === 'upgrade-skill') {
          return [node.grantsSkillId]
        }
        return []
      }),
    )
    for (const skill of defaultSkillsConfig.skills) {
      expect(treeSkillIds.has(skill.id)).toBe(true)
    }
  })

  it('includes a five-rank Critical Power stat-bonus node', () => {
    const tree = defaultSkillTreesConfig.skillTrees.find((entry) => entry.id === 'warrior')
    const node = tree?.nodes.find((entry) => entry.id === 'warrior-critical-power')

    expect(node).toMatchObject({
      type: 'stat-bonus',
      maxRanks: 5,
      icon: 'powerUp',
      statBonuses: [
        { stat: 'critRate', value: 0.1 },
        { stat: 'critDamage', value: 0.2 },
      ],
    })
  })
})
