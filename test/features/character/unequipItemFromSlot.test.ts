import { describe, expect, it } from 'vitest'
import { equipItemFromInventory } from '@/features/character/equipItemFromInventory'
import { unequipItemFromSlot } from '@/features/character/unequipItemFromSlot'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createCharacterTestStore, runAppThunk } from '../../helpers/createCharacterTestStore'

describe('unequipItemFromSlot', () => {
  it('returns the equipped item to inventory and clears the slot', () => {
    const store = createCharacterTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'helmet', amount: 1 }))
    runAppThunk(
      store,
      equipItemFromInventory({
        slotId: 'head',
        inventorySlotIndex: 0,
        itemId: 'helmet',
      }),
    )

    runAppThunk(store, unequipItemFromSlot('head'))

    expect(store.getState().character.character.equipment.head).toBeNull()
    expect(store.getState().inventory.slots[0]).toMatchObject({
      amount: 1,
      item: { id: 'helmet' },
    })
  })

  it('does nothing when the equipment slot is empty', () => {
    const store = createCharacterTestStore()
    const before = store.getState()

    runAppThunk(store, unequipItemFromSlot('head'))

    expect(store.getState()).toEqual(before)
  })
})
