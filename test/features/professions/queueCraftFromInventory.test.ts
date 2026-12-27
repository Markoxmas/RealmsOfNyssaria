import { beforeEach, describe, expect, it, vi } from 'vitest'
import { queueCraftFromInventory } from '@/features/professions/queueCraftFromInventory'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createAppTestStore, runAppThunkOnStore } from '../../helpers/createAppTestStore'

describe('queueCraftFromInventory', () => {
  beforeEach(() => {
    vi.spyOn(Date, 'now').mockReturnValue(50_000)
    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      'craft-task-1' as ReturnType<Crypto['randomUUID']>,
    )
  })

  it('returns true and queues a craft task when materials and level are sufficient', () => {
    const store = createAppTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'sand-ore', amount: 5 }))

    const queued = runAppThunkOnStore(
      store,
      queueCraftFromInventory({
        professionId: 'smithing',
        professionName: 'Smithing',
        craftId: 'sand-bar',
        amount: 2,
        professionLevel: 1,
      }),
    )

    expect(queued).toBe(true)
    expect(store.getState().tasks.items).toHaveLength(1)
    expect(store.getState().tasks.items[0]?.kind).toBe('craft')
  })

  it('returns false when profession level is below the craft requirement', () => {
    const store = createAppTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'sand-ore', amount: 10 }))

    const queued = runAppThunkOnStore(
      store,
      queueCraftFromInventory({
        professionId: 'smithing',
        professionName: 'Smithing',
        craftId: 'super-sand-bar',
        amount: 1,
        professionLevel: 1,
      }),
    )

    expect(queued).toBe(false)
    expect(store.getState().tasks.items).toHaveLength(0)
  })

  it('returns false when inventory cannot supply the requested craft amount', () => {
    const store = createAppTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'sand-ore', amount: 1 }))

    const queued = runAppThunkOnStore(
      store,
      queueCraftFromInventory({
        professionId: 'smithing',
        professionName: 'Smithing',
        craftId: 'sand-bar',
        amount: 5,
        professionLevel: 1,
      }),
    )

    expect(queued).toBe(false)
  })
})
