import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import { collectCompletedTask } from '@/features/tasks/collectCompletedTask'
import inventoryReducer from '@/features/inventory/inventorySlice'
import tasksReducer from '@/features/tasks/tasksSlice'
import type { GatherTask } from '@/types/tasks/gatherTask'

function runAppThunk(store: ReturnType<typeof configureStore>, thunk: AppThunk) {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}

describe('collectCompletedTask', () => {
  it('dismisses gather tasks without granting items again', () => {
    const gatherTask: GatherTask = {
      kind: 'gather',
      id: 'gather-1',
      professionName: 'Woodcutting',
      itemId: 'palm-log',
      itemName: 'Palm Log',
      amount: 1,
      durationMs: 1000,
      startedAt: 0,
      endsAt: 1000,
      grantedAmount: 1,
    }

    const store = configureStore({
      reducer: {
        tasks: tasksReducer,
        inventory: inventoryReducer,
      },
      preloadedState: {
        tasks: { items: [gatherTask], combatProfileFingerprint: '' },
      },
    })

    const inventoryBefore = store.getState().inventory

    runAppThunk(store, collectCompletedTask(gatherTask))

    expect(store.getState().tasks.items).toEqual([])
    expect(store.getState().inventory).toEqual(inventoryBefore)
  })
})