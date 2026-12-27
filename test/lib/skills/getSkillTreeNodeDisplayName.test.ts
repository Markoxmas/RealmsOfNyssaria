import { describe, expect, it } from 'vitest'
import { getSkillTreeNodeDisplayName } from '@/lib/skills/getSkillTreeNodeDisplayName'
import type { Skill } from '@/types/skills/skill'
import type { SkillTreeLearnSkillNode } from '@/types/skills/skillTreeLearnSkillNode'
import type { SkillTreeStatBonusNode } from '@/types/skills/skillTreeStatBonusNode'
import type { SkillTreeUpgradeSkillNode } from '@/types/skills/skillTreeUpgradeSkillNode'

const skillsById = {
  'crushing-blow': { name: 'Crushing Blow' } as Skill,
  'arcane-bolt': { name: 'Arcane Bolt' } as Skill,
}

const learnNode: SkillTreeLearnSkillNode = {
  id: 'warrior-crushing-blow',
  row: 1,
  column: 1,
  maxRanks: 1,
  type: 'learn-skill',
  skillId: 'crushing-blow',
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
  requires: [],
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
  statBonuses: [{ stat: 'critRate', value: 0.1 }],
  requires: [],
}

describe('getSkillTreeNodeDisplayName', () => {
  it('returns the learned skill name', () => {
    expect(getSkillTreeNodeDisplayName(learnNode, skillsById)).toBe('Crushing Blow')
  })

  it('returns the replaced skill name for an upgrade node', () => {
    expect(getSkillTreeNodeDisplayName(upgradeNode, skillsById)).toBe('Arcane Bolt')
  })

  it('returns the stat-bonus node name', () => {
    expect(getSkillTreeNodeDisplayName(statBonusNode, skillsById)).toBe('Critical Power')
  })
})
