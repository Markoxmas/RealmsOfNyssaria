import { describe, expect, it } from 'vitest'
import { getSkillTreeNodeDisplaySkillId } from '@/lib/skills/getSkillTreeNodeDisplaySkillId'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeStatBonusNode } from '@/types/skills/skillTreeStatBonusNode'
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

const statBonusNode: SkillTreeStatBonusNode = {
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
  requires: [{ nodeId: 'warrior-crushing-blow', points: 1 }],
}

describe('getSkillTreeNodeDisplaySkillId', () => {
  it('returns the learned skill id for a learn-skill node', () => {
    expect(getSkillTreeNodeDisplaySkillId(learnNode)).toBe('arcane-bolt')
  })

  it('returns the replaced skill id for an upgrade-skill node', () => {
    expect(getSkillTreeNodeDisplaySkillId(upgradeNode)).toBe('arcane-bolt')
  })

  it('returns undefined for a stat-bonus node', () => {
    expect(getSkillTreeNodeDisplaySkillId(statBonusNode)).toBeUndefined()
  })
})
