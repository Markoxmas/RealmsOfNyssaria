import { describe, expect, it } from 'vitest'
import { defaultCraftsById } from '@/config/default/loaders/crafting'
import { getMaxCraftAmount } from '@/lib/professions/getMaxCraftAmount'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import { testInventorySlot } from '../../helpers/inventoryTestFixtures'

describe('getMaxCraftAmount', () => {
  it('returns zero when material list is empty', () => {
    expect(getMaxCraftAmount([], [])).toBe(0)
  })

  it('limits crafts by the scarcest material in inventory', () => {
    const slots: InventorySlot[] = [testInventorySlot('sand-ore', 5)]
    const sandBar = defaultCraftsById['sand-bar']

    expect(getMaxCraftAmount(slots, sandBar.materials)).toBe(5)
  })

  it('returns zero when inventory lacks required materials', () => {
    const sandBar = defaultCraftsById['sand-bar']

    expect(getMaxCraftAmount([null], sandBar.materials)).toBe(0)
  })
})
