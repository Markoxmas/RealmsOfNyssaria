import { describe, expect, it } from 'vitest'
import { nextBattleEvent } from '@/lib/battle/nextBattleEvent'

describe('nextBattleEvent', () => {
  it('selects the character when their attack is sooner', () => {
    expect(
      nextBattleEvent({ characterNextAttackAt: 100, monsterNextAttackAt: 200 }),
    ).toEqual({ at: 100, attacker: 'character' })
  })

  it('selects the monster when their attack is sooner', () => {
    expect(
      nextBattleEvent({ characterNextAttackAt: 300, monsterNextAttackAt: 200 }),
    ).toEqual({ at: 200, attacker: 'monster' })
  })

  it('gives the character priority on equal attack times', () => {
    expect(
      nextBattleEvent({ characterNextAttackAt: 150, monsterNextAttackAt: 150 }),
    ).toEqual({ at: 150, attacker: 'character' })
  })
})
