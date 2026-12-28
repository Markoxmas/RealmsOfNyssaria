import { describe, expect, it } from 'vitest'
import { getLiveCharacterCombatState } from '@/lib/battle/getLiveCharacterCombatState'
import { minimalBattleTask } from '../../helpers/minimalBattleTask'
import type { TaskItem } from '@/types/tasks/taskItem'

describe('getLiveCharacterCombatState', () => {
  it('returns null when there are no combat tasks', () => {
    expect(getLiveCharacterCombatState([], 100)).toBeNull()
  })

  it('returns live hp from the active unfinished combat task', () => {
    const tasks: TaskItem[] = [
      minimalBattleTask({
        events: [
          {
            at: 50,
            battleIndex: 0,
            attacker: 'monster',
            damage: 10,
            characterHp: 70,
            characterMaxHp: 100,
            characterResource: 80,
            characterMaxResource: 100,
            characterShield: 0,
            monsterHp: 40,
            isCrit: false,
            isBlocked: false,
            heal: 0,
          },
        ],
        endsAt: 500,
      }),
    ]

    expect(getLiveCharacterCombatState(tasks, 100)).toEqual({
      hp: 70,
      totalHp: 100,
      resource: 80,
      totalResource: 100,
    })
  })
})
