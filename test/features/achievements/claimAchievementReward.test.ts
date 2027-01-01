import { describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import type { AppDispatch, AppThunk, RootState } from '@/app/store'
import achievementsReducer, {
  selectAchievementsState,
} from '@/features/achievements/achievementsSlice'
import { claimAchievementReward } from '@/features/achievements/claimAchievementReward'
import { createInitialAchievementsSliceState } from '@/lib/achievements/createInitialAchievementsState'
import { createEmptyInventoryState } from '@/lib/inventory/createStarterInventoryState'
import inventoryReducer from '@/features/inventory/inventorySlice'

function runAppThunk(store: ReturnType<typeof configureStore>, thunk: AppThunk) {
  return thunk(store.dispatch as AppDispatch, store.getState as () => RootState)
}

function itemAmountInSlots(
  slots: ({ item: { id: string }; amount: number } | null)[],
  itemId: string,
) {
  return slots.reduce(
    (total, slot) => (slot?.item.id === itemId ? total + slot.amount : total),
    0,
  )
}

describe('claimAchievementReward', () => {
  it('adds configured item after unlock and hides repeat claims', () => {
    const store = configureStore({
      reducer: {
        achievements: achievementsReducer,
        inventory: inventoryReducer,
      },
      preloadedState: {
        achievements: {
          ...createInitialAchievementsSliceState(),
          unlockedAtByAchievementId: { 'monkey-slayer-i': 1_000 },
        },
        inventory: createEmptyInventoryState(),
      },
    })

    expect(itemAmountInSlots(store.getState().inventory.slots, 'monkey-token')).toBe(0)
    expect(runAppThunk(store, claimAchievementReward('monkey-slayer-i'))).toBe(true)
    const state = store.getState() as RootState
    expect(itemAmountInSlots(state.inventory.slots, 'monkey-token')).toBe(1)
    expect(
      selectAchievementsState(state).rewardsClaimedAtByAchievementId['monkey-slayer-i'],
    ).toBeGreaterThan(0)

    expect(runAppThunk(store, claimAchievementReward('monkey-slayer-i'))).toBe(false)
    expect(itemAmountInSlots(store.getState().inventory.slots, 'monkey-token')).toBe(1)
  })
})