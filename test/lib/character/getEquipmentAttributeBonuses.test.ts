import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { createEmptyEquipment } from '@/lib/character/createEmptyEquipment'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'

describe('getEquipmentAttributeBonuses', () => {
  it('sums bonuses from equipped items', () => {
    const equipment = createEmptyEquipment()
    equipment.head = { itemId: 'helmet', amount: 1 }

    expect(getEquipmentAttributeBonuses(equipment, defaultItemsById)).toEqual({
      str: 10,
      sta: 10,
      int: 0,
      dex: 0,
    })
  })

  it('returns zeros when no items are equipped', () => {
    expect(getEquipmentAttributeBonuses(createEmptyEquipment(), defaultItemsById)).toEqual({
      str: 0,
      sta: 0,
      int: 0,
      dex: 0,
    })
  })
})
