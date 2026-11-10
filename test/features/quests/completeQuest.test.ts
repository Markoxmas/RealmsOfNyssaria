import { describe, expect, it } from 'vitest'
import { completeQuest } from '@/features/quests/completeQuest'
import { questAccepted } from '@/features/quests/questAccepted'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

describe('completeQuest', () => {
  it('returns true and marks the quest completed when assignments are satisfied', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'monkey-tokens' }))
    store.dispatch(inventoryItemsAdded({ itemId: 'monkey-token', amount: 8 }))

    const completed = runAppThunkOnStore(store, completeQuest('monkey-tokens'))

    expect(completed).toBe(true)
    expect(store.getState().quests.byId['monkey-tokens']?.status).toBe('completed')
  })

  it('returns false when the quest is not ongoing', () => {
    const store = createAppTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'monkey-token', amount: 8 }))

    const completed = runAppThunkOnStore(store, completeQuest('monkey-tokens'))

    expect(completed).toBe(false)
    expect(store.getState().quests.byId['monkey-tokens']).toBeUndefined()
  })

  it('returns false when assignment progress is incomplete', () => {
    const store = createAppTestStore()
    store.dispatch(questAccepted({ questId: 'monkey-tokens' }))
    store.dispatch(inventoryItemsAdded({ itemId: 'monkey-token', amount: 3 }))

    const completed = runAppThunkOnStore(store, completeQuest('monkey-tokens'))

    expect(completed).toBe(false)
    expect(store.getState().quests.byId['monkey-tokens']?.status).toBe('ongoing')
  })
})
