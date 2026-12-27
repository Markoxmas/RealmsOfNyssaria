import { describe, expect, it } from 'vitest'
import { defaultSkillsById } from '@/config/default/loaders/skills'
import { simulateBattle } from '@/lib/battle/simulateBattle'
import { createEmptySkillLoadout } from '@/lib/skills/createEmptySkillLoadout'
import type { BattleCombatant } from '@/types/battle/battleCombatant'
import { createTestBattleCharacter } from '../../helpers/createTestBattleCharacter'

function createSkillMonster(): BattleCombatant {
  return {
    atk: 1,
    lowAtk: 1,
    highAtk: 1,
    atkIntervalMs: 10_000,
    hp: 10_000,
    maxHp: 10_000,
    def: 0,
    critRate: 0,
    critDamage: 0,
    blockRate: 0,
    absorb: 0,
    shield: 0,
    bloodsuck: 0,
    scalingStr: 1,
    scalingDex: 1,
    scalingInt: 1,
    skillLoadout: createEmptySkillLoadout(),
  }
}

describe('simulateBattle skill procs', () => {
  it('can apply a DoT proc when arcane bolt finishes casting', () => {
    const arcaneBolt = defaultSkillsById['arcane-bolt-ignite']
    expect(arcaneBolt?.skillType).toBe('casting-spell')
    if (arcaneBolt?.skillType !== 'casting-spell') {
      return
    }
    expect(arcaneBolt.onUseTriggers?.[0]?.skillId).toBe('ignite')

    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: ['arcane-bolt-ignite', null, null, null, null],
        lowAtk: 1,
        highAtk: 1,
        critRate: 0,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0,
    })

    const procDot = result.events.find(
      (event) => event.kind === 'dotApply' && event.skillId === 'ignite',
    )
    expect(procDot).toBeDefined()
    expect(procDot?.triggeredBySkillId).toBe('arcane-bolt-ignite')
    expect(procDot?.attacker).toBe('character')
  })

  it('can apply a debuff proc when crushing blow hits', () => {
    const crushingBlow = defaultSkillsById['crushing-blow']
    expect(crushingBlow?.skillType).toBe('physical-attack')

    const result = simulateBattle({
      character: createTestBattleCharacter({
        skillLoadout: ['crushing-blow', null, null, null, null],
        lowAtk: 1,
        highAtk: 1,
        critRate: 0,
      }),
      monster: createSkillMonster(),
      startedAt: 0,
      battleIndex: 0,
      nextRandom: () => 0,
    })

    const procDebuff = result.events.find(
      (event) => event.kind === 'buffApply' && event.skillId === 'curse-of-weakness',
    )
    expect(procDebuff).toBeDefined()
    expect(procDebuff?.triggeredBySkillId).toBe('crushing-blow')
  })
})