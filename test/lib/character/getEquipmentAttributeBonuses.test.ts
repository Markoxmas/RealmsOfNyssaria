import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentAttributeBonuses } from '@/lib/character/getEquipmentAttributeBonuses'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { testEquippedSlot } from '../../helpers/inventoryTestFixtures'

describe('getEquipmentAttributeBonuses', () => {
  it('returns STR/STA/INT/DEX totals from equipment and gems', () => {
    const equipment = createInitialCharacter().equipment
    equipment.head = testEquippedSlot('helmet')

    const bonuses = getEquipmentAttributeBonuses(equipment, defaultItemsById)

    expect(bonuses.str).toBeGreaterThan(0)
  })

  it('returns zero bonuses when nothing is equipped', () => {
    const equipment = createInitialCharacter().equipment

    expect(getEquipmentAttributeBonuses(equipment, defaultItemsById)).toEqual({
      str: 0,
      sta: 0,
      int: 0,
      dex: 0,
    })
  })
})