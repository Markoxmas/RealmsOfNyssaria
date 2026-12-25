import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import {
  createEmptyInventoryState,
  createStarterInventoryState,
} from '@/lib/inventory/createStarterInventoryState'

describe('createStarterInventoryState', () => {
  it('returns empty slots from createEmptyInventoryState', () => {
    const state = createEmptyInventoryState()
    expect(state.gold).toBe(0)
    expect(state.slots.every((slot) => slot === null)).toBe(true)
  })

  it('places one of each config item', () => {
    const state = createStarterInventoryState()
    const itemIds = Object.keys(defaultItemsById)

    for (const itemId of itemIds) {
      const total = state.slots.reduce(
        (sum, slot) => (slot?.item.id === itemId ? sum + slot.amount : sum),
        0,
      )
      expect(total).toBe(1)
    }
  })

  it('starts with 10000 gold', () => {
    expect(createStarterInventoryState().gold).toBe(10_000)
  })
})