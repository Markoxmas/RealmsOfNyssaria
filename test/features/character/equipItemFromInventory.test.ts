import { describe, expect, it } from 'vitest'
import { equipItemFromInventory } from '@/features/character/equipItemFromInventory'
import { inventoryItemsAdded } from '@/features/inventory/inventorySlice'
import { createCharacterTestStore, runAppThunk } from '../../helpers/createCharacterTestStore'

describe('equipItemFromInventory', () => {
  it('dispatches equipmentEquipped when the item is valid for the slot', () => {
    const store = createCharacterTestStore()
    store.dispatch(inventoryItemsAdded({ itemId: 'angel-wings', amount: 1 }))

    runAppThunk(
      store,
      equipItemFromInventory({
        slotId: 'wings',
        inventorySlotIndex: 0,
        itemId: 'angel-wings',
      }),
    )

    expect(store.getState().character.character.equipment.wings?.item.id).toBe('angel-wings')
    expect(
      store.getState().inventory.slots.some((slot) => slot?.item.id === 'rapid-angel-wings'),
    ).toBe(true)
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
