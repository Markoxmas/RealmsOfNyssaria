import type { BattleEvent } from '@/types/battle/battleEvent'
import type { BattleTask } from '@/types/tasks/battleTask'

export function minimalBattleEvent(overrides?: Partial<BattleEvent>): BattleEvent {
  return {
    at: 100,
    battleIndex: 0,
    attacker: 'character',
    damage: 10,
    characterHp: 90,
    characterMaxHp: 100,
    characterResource: 90,
    characterMaxResource: 100,
    characterShield: 0,
    monsterHp: 40,
    isCrit: false,
    isBlocked: false,
    heal: 0,
    ...overrides,
  }
}

export function minimalBattleTask(overrides?: Partial<BattleTask>): BattleTask {
  return {
    kind: 'battle',
    id: 'task-1',
    monsterId: 'monkey',
    monsterName: 'Monkey',
    amount: 1,
    monsterMaxHp: 50,
    expPerKill: 30,
    grantedKills: 0,
    characterName: 'Hero',
    characterTotalHp: 100,
    characterHpAtStart: 100,
    characterTotalResource: 100,
    characterResourceAtStart: 100,
    startedAt: 0,
    endsAt: 500,
    events: [minimalBattleEvent()],
    outcome: 'characterWon',
    drops: { gold: 0, items: [] },
    dropsByKill: [],
    ...overrides,
  }
}
