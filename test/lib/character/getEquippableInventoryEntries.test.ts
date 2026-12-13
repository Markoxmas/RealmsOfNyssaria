import { describe, expect, it } from 'vitest'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'
import { getEquippableInventoryEntries } from '@/lib/character/getEquippableInventoryEntries'
import type { InventorySlot } from '@/types/inventory/inventorySlot'

describe('getEquippableInventoryEntries', () => {
  it('returns helmet stacks for the head slot when class and level allow it', () => {
    const slots: InventorySlot[] = [
      testInventorySlot('helmet', 1),
      testInventorySlot('palm-log', 5),
    ]

    const entries = getEquippableInventoryEntries(slots, 'head', 'warrior', 1)

    expect(entries).toHaveLength(1)
    expect(entries[0]).toMatchObject({
      inventorySlotIndex: 0,
      itemId: 'helmet',
      amount: 1,
      item: { id: 'helmet', subtype: 'head' },
    })
  })

  it('excludes equipment that does not match the slot subtype', () => {
    const slots: InventorySlot[] = [testInventorySlot('ring', 1)]

    expect(
      getEquippableInventoryEntries(slots, 'head', 'warrior', 1),
    ).toEqual([])
  })
})