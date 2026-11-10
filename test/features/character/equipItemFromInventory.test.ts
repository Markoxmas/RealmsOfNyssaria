import { describe, expect, it } from 'vitest'
import { equipItemFromInventory } from '@/features/character/equipItemFromInventory'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createCharacterTestStore, runAppThunk } from '../../helpers/createCharacterTestStore'

describe('equipItemFromInventory', () => {
  it('dispatches equipmentEquipped when the item is valid for the slot', () => {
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

    expect(store.getState().character.character.equipment.head).toEqual({ itemId: 'helmet' })
    expect(store.getState().inventory.slots[0]).toBeNull()
  })

  it('does nothing when the inventory slot index is empty', () => {
    const store = createCharacterTestStore()
    const before = store.getState()

    runAppThunk(
      store,
      equipItemFromInventory({
        slotId: 'head',
        inventorySlotIndex: 0,
        itemId: 'helmet',
      }),
    )

    expect(store.getState()).toEqual(before)
  })
})
