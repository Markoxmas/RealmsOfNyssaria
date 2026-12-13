import { describe, expect, it } from 'vitest'
import { defaultItemsById } from '@/config/default/loaders/items'
import { getEquipmentStatBonuses } from '@/lib/character/getEquipmentStatBonuses'
import { createInitialCharacter } from '@/lib/character/createInitialCharacter'
import { testEquippedSlot } from '../../helpers/inventoryTestFixtures'

describe('getEquipmentStatBonuses', () => {
  it('adds helmet attribute bonuses from worn head gear', () => {
    const equipment = createInitialCharacter().equipment
    equipment.head = testEquippedSlot('helmet')

    const totals = getEquipmentStatBonuses(equipment, defaultItemsById)

    expect(totals.str).toBeGreaterThan(0)
  })

  it('adds chest attribute bonuses from worn chest gear', () => {
    const equipment = createInitialCharacter().equipment
    equipment.chest = testEquippedSlot('chest')

    const totals = getEquipmentStatBonuses(equipment, defaultItemsById)

    expect(totals.sta).toBeGreaterThan(0)
  })

  it('adds gem bonuses socketed in worn equipment', () => {
    const equipment = createInitialCharacter().equipment
    const sword = testEquippedSlot('sword')
    sword.item.gems = ['garnet-of-strength']
    equipment.mainHand = sword

    const totals = getEquipmentStatBonuses(equipment, defaultItemsById)

    expect(totals.str).toBeGreaterThan(0)
  })
})