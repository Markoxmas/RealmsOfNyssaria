import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { getActiveBattleBuffsFromEvents } from '@/lib/battle/getActiveBattleBuffsFromEvents'
import { minimalBattleEvent } from '../../helpers/minimalBattleTask'

describe('getActiveBattleBuffsFromEvents', () => {
  it('keeps a self-buff after the monster dies', () => {
    const buffs = getActiveBattleBuffsFromEvents({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'buffApply',
          skillId: 'battle-shout',
          damage: 0,
          buffExpiresAt: 30_000,
          monsterHp: 40,
        }),
        minimalBattleEvent({
          at: 2_000,
          kind: 'hit',
          skillId: 'crushing-blow',
          monsterHp: 0,
        }),
      ],
      nowMs: 2_500,
      skillsById: defaultSkillsById,
    })

    expect(buffs).toHaveLength(1)
    expect(buffs[0]?.skillId).toBe('battle-shout')
    expect(buffs[0]?.target).toBe('character')
  })

  it('drops an enemy debuff when the monster dies', () => {
    const buffs = getActiveBattleBuffsFromEvents({
      events: [
        minimalBattleEvent({
          at: 0,
          kind: 'buffApply',
          skillId: 'curse-of-weakness',
          damage: 0,
          buffExpiresAt: 15_000,
          monsterHp: 40,
        }),
        minimalBattleEvent({
          at: 2_000,
          kind: 'hit',
          skillId: 'crushing-blow',
          monsterHp: 0,
        }),
      ],
      nowMs: 2_500,
      skillsById: defaultSkillsById,
    })

    expect(buffs).toHaveLength(0)
  })
})
