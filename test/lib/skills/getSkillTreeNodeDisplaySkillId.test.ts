import { describe, expect, it } from 'vitest'
import { getSkillTreeNodeDisplaySkillId } from '@/lib/skills/getSkillTreeNodeDisplaySkillId'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeUpgradeSkillNode } from '@/types/skills/skillTreeUpgradeSkillNode'

const learnNode: SkillTreeLearnSkillNode = {
  id: 'warrior-arcane-bolt',
  row: 1,
  column: 1,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'arcane-bolt',
  requires: [],
}

const upgradeNode: SkillTreeUpgradeSkillNode = {
  id: 'warrior-arcane-bolt-ignite',
  row: 2,
  column: 1,
  maxRanks: 1,
  type: 'upgrade-skill',
  replacesSkillId: 'arcane-bolt',
  grantsSkillId: 'arcane-bolt-ignite',
  description: 'Arcane Bolt has a 50% chance to Ignite the enemy.',
  requires: [{ nodeId: 'warrior-arcane-bolt', points: 1 }],
}

describe('getSkillTreeNodeDisplaySkillId', () => {
  it('returns the learned skill id for a learn-skill node', () => {
    expect(getSkillTreeNodeDisplaySkillId(learnNode)).toBe('arcane-bolt')
  })

  it('returns the replaced skill id for an upgrade-skill node', () => {
    expect(getSkillTreeNodeDisplaySkillId(upgradeNode)).toBe('arcane-bolt')
  })
})
