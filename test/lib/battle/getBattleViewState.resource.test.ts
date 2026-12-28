import { describe, expect, it } from 'vitest'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { minimalBattleTask } from '../../helpers/minimalBattleTask'

describe('getBattleViewState resource playback', () => {
  it('keeps landed MP during a later castStart', () => {
    const task = minimalBattleTask({
      characterResourceAtStart: 214,
      characterTotalResource: 214,
      events: [
        {
          at: 50,
          battleIndex: 0,
          attacker: 'character',
          damage: 10,
          characterHp: 90,
          characterMaxHp: 100,
          characterResource: 213,
          characterMaxResource: 214,
          characterShield: 0,
          monsterHp: 40,
          isCrit: false,
          isBlocked: false,
          heal: 0,
          kind: 'hit',
          skillId: 'arcane-bolt',
        },
        {
          at: 60,
          battleIndex: 0,
          attacker: 'character',
          damage: 0,
          characterHp: 90,
          characterMaxHp: 100,
          characterResource: 214,
          characterMaxResource: 214,
          characterShield: 0,
          monsterHp: 40,
          isCrit: false,
          isBlocked: false,
          heal: 0,
          kind: 'castStart',
          skillId: 'fireball',
          castEndsAt: 200,
        },
      ],
      startedAt: 0,
      endsAt: 500,
    })

    expect(getBattleViewState(task, 75).characterResource).toBe(213)
  })
})