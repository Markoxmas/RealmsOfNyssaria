import { describe, expect, it } from 'vitest'
import { getEquippableInventoryEntries } from '@/lib/character/getEquippableInventoryEntries'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('getEquippableInventoryEntries', () => {
  it('lists wings items only for the wings slot', () => {
    const slots = [testInventorySlot('angel-wings'), testInventorySlot('helmet')]

    const wingsEntries = getEquippableInventoryEntries(slots, 'wings', 'warrior', 1)
    expect(wingsEntries).toHaveLength(1)
    expect(wingsEntries[0]?.itemId).toBe('angel-wings')

    const headEntries = getEquippableInventoryEntries(slots, 'head', 'warrior', 1)
    expect(headEntries).toHaveLength(1)
    expect(headEntries[0]?.itemId).toBe('helmet')
  })
})