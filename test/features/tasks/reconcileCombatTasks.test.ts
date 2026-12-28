import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import { reconcileCombatTasks } from '@/features/tasks/reconcileCombatTasks'
import tasksReducer from '@/features/tasks/tasksSlice'
import characterReducer from '@/features/character/characterSlice'
import inventoryReducer from '@/features/inventory/inventorySlice'
import settingsReducer from '@/features/settings/settingsSlice'
import skillsReducer from '@/features/skills/skillsSlice'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import type { BattleTask } from '@/types/tasks/battleTask'

function makeStore(task: BattleTask) {
  return configureStore({
    reducer: {
      tasks: tasksReducer,
      character: characterReducer,
      inventory: inventoryReducer,
      settings: settingsReducer,
      skills: skillsReducer,
    },
    preloadedState: {
      tasks: {
        items: [task],
        combatProfileFingerprint: '',
      },
      character: {
        character: createInitialCharacter(),
      },
      inventory: {
        slots: [],
        gold: 0,
      },
    },
  })
}

describe('reconcileCombatTasks', () => {
  it('syncs fingerprint without re-simulating when the stored fingerprint was empty', () => {
    const task: BattleTask = {
      kind: 'battle',
      id: 'b1',
      monsterId: 'monkey',
      monsterName: 'Monkey',
      amount: 5,
      monsterMaxHp: 50,
      expPerKill: 30,
      grantedKills: 0,
      characterName: 'Hero',
      characterTotalHp: 100,
      characterHpAtStart: 100,
      characterTotalResource: 100,
      characterResourceAtStart: 100,
      startedAt: 0,
      endsAt: 60_000,
      events: [],
      outcome: 'characterWon',
      drops: { gold: 0, items: [] },
      dropsByKill: [],
      estimateStartedAt: 0,
      estimateTotalMs: 45_000,
    }

    const store = makeStore(task)
    const eventsBefore = store.getState().tasks.items[0]

    store.dispatch(reconcileCombatTasks({ nowMs: 1_000 }) as never)

    const { tasks } = store.getState()
    expect(tasks.combatProfileFingerprint).not.toBe('')
    expect(tasks.items[0]).toEqual(eventsBefore)
    expect((tasks.items[0] as BattleTask).estimateStartedAt).toBe(0)
    expect((tasks.items[0] as BattleTask).estimateTotalMs).toBe(45_000)
  })
})