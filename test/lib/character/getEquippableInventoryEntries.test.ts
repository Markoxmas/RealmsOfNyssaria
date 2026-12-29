import { describe, expect, it } from 'vitest'
import { getEquippableInventoryEntries } from '@/lib/character/getEquippableInventoryEntries'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('getEquippableInventoryEntries', () => {
  it('lists helmet items only for the head slot', () => {
    const slots = [testInventorySlot('helmet'), testInventorySlot('cloak')]

    const headEntries = getEquippableInventoryEntries(slots, 'head', 'mage', 1)
    expect(headEntries).toHaveLength(1)
    expect(headEntries[0]?.itemId).toBe('helmet')

    const cloakEntries = getEquippableInventoryEntries(slots, 'cloak', 'mage', 1)
    expect(cloakEntries).toHaveLength(1)
    expect(cloakEntries[0]?.itemId).toBe('cloak')
  })

  it('lists no equipment for the mount slot', () => {
    const slots = [testInventorySlot('helmet')]
    expect(getEquippableInventoryEntries(slots, 'mount', 'mage', 1)).toEqual([])
  })
})
