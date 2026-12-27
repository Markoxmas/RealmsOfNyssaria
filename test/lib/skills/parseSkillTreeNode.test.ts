import { describe, expect, it } from 'vitest'
import { parseSkillTreeNode } from '@/lib/skills/parseSkillTreeNode'

const knownSkillIds = new Set(['crushing-blow'])

describe('parseSkillTreeNode', () => {
  it('parses a learn-skill node', () => {
    expect(
      parseSkillTreeNode(
        {
          id: 'warrior-crushing-blow',
          row: 1,
          column: 1,
          maxRanks: 1,
          type: 'learn-skill',
          skillId: 'crushing-blow',
        },
        knownSkillIds,
      ),
    ).toMatchObject({ type: 'learn-skill', skillId: 'crushing-blow' })
  })

  it('parses a stat-bonus node', () => {
    expect(
      parseSkillTreeNode(
        {
          id: 'warrior-critical-power',
          row: 2,
          column: 2,
          maxRanks: 5,
          type: 'stat-bonus',
          name: 'Critical Power',
          icon: 'powerUp',
          description: 'Each point increases crit rate by 10% and crit damage by 20%.',
          statBonuses: [
            { stat: 'critRate', value: 0.1 },
            { stat: 'critDamage', value: 0.2 },
          ],
        },
        knownSkillIds,
      ),
    ).toMatchObject({
      type: 'stat-bonus',
      maxRanks: 5,
      icon: 'powerUp',
    })
  })

  it('returns null for an unknown node type', () => {
    expect(
      parseSkillTreeNode(
        {
          id: 'warrior-unknown',
          row: 1,
          column: 1,
          maxRanks: 1,
          type: 'unknown',
        },
        knownSkillIds,
      ),
    ).toBeNull()
  })
})
