import { describe, expect, it } from 'vitest'
import { getEquipmentInventoryEntries } from '@/lib/inventory/getEquipmentInventoryEntries'
import type { InventorySlot } from '@/types/inventory/inventorySlot'
import type { EquipmentItem } from '@/types/items/item'

const ironHelmet: EquipmentItem = {
  id: 'iron-helmet',
  name: 'Iron Helmet',
  type: 'equipment',
  subtype: 'head',
  rarity: 'common',
  tier: 1,
  icon: 'iron-helmet',
  gemSlots: 0,
  gems: [],
}

const palmLog = {
  id: 'palm-log',
  name: 'Palm Log',
  type: 'profession' as const,
  subtype: 'woodcutting',
  icon: 'palm-log',
}

describe('getEquipmentInventoryEntries', () => {
  it('returns only inventory slots that hold equipment items', () => {
    const slots: InventorySlot[] = [
      { itemId: 'iron-helmet', amount: 1 },
      { itemId: 'palm-log', amount: 5 },
      null,
    ]
    const itemsById = {
      'iron-helmet': ironHelmet,
      'palm-log': palmLog,
    }

    const entries = getEquipmentInventoryEntries(slots, itemsById)

    expect(entries).toHaveLength(1)
    expect(entries[0]).toEqual({
      inventorySlotIndex: 0,
      itemId: 'iron-helmet',
      amount: 1,
      item: ironHelmet,
    })
  })
})