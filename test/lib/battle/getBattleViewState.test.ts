import { describe, expect, it } from 'vitest'
import { getBattleViewState } from '@/lib/battle/getBattleViewState'
import { minimalBattleEvent, minimalBattleTask } from '../../helpers/minimalBattleTask'

describe('getBattleViewState', () => {
  it('returns starting HP before the task has begun', () => {
    const task = minimalBattleTask()

    expect(getBattleViewState(task, 0)).toEqual({
      battleIndex: 0,
      monsterHp: 50,
      characterHp: 100,
      characterMaxHp: 100,
      characterResource: 100,
      characterMaxResource: 100,
      characterShield: 0,
      isComplete: false,
      isBetweenBattles: false,
    })
  })

  it('reflects the last event at or before nowMs', () => {
    const task = minimalBattleTask({
      events: [minimalBattleEvent({ at: 50, monsterHp: 25, characterHp: 85 })],
    })

    expect(getBattleViewState(task, 75).monsterHp).toBe(25)
    expect(getBattleViewState(task, 75).characterHp).toBe(85)
  })

  it('marks complete when character hp reaches zero or past endsAt', () => {
    const task = minimalBattleTask({
      events: [minimalBattleEvent({ at: 100, characterHp: 0, monsterHp: 10 })],
    })

    expect(getBattleViewState(task, 200).isComplete).toBe(true)
  })
})
