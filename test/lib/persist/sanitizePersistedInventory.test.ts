import { describe, expect, it } from 'vitest'
import { sanitizePersistedInventory } from '@/lib/persist/sanitizePersistedInventory'
import { inventorySlotCount } from '@/lib/inventory/inventorySlotCount'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('sanitizePersistedInventory', () => {
  it('returns normalized slots and drops unknown item ids', () => {
    const result = sanitizePersistedInventory({
      gold: 500,
      slots: [testInventorySlot('palm-log', 3), testInventorySlot('helmet', 1), { item: { id: 'nope' }, amount: 1 }],
    })

    expect(result?.gold).toBe(500)
    expect(result?.slots).toHaveLength(inventorySlotCount)
    expect(result?.slots[0]?.item.id).toBe('palm-log')
    expect(result?.slots[0]?.amount).toBe(3)
    expect(result?.slots[1]?.item.id).toBe('helmet')
    expect(result?.slots[2]).toBeNull()
  })
})